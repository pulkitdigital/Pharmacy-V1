// Creates the owner's login in Firebase from .env.local. Run it again after changing the password there.
//   npm run create-owner
import { createSign } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { readAdmin, readEnv } from './adminEnv.js';

const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');

export async function createOwner(admin, key, call = fetch) {
  const send = async (url, options) => {
    const r = await call(url, options), body = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(body.error?.message || body.error_description || `Google answered ${r.status}`), { code: body.error?.message });
    return body;
  };
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/cloud-platform https://www.googleapis.com/auth/identitytoolkit https://www.googleapis.com/auth/datastore', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 600 })}`;
  const assertion = `${unsigned}.${createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url')}`;
  const { access_token } = await send('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }) });
  const headers = { authorization: `Bearer ${access_token}`, 'content-type': 'application/json' };
  const auth = `https://identitytoolkit.googleapis.com/v1/projects/${key.project_id}/accounts`;
  const post = (url, body) => send(url, { method: 'POST', headers, body: JSON.stringify(body) });

  const found = (await post(`${auth}:lookup`, { email: [admin.email] })).users?.[0];
  const uid = found?.localId || (await post(auth, { email: admin.email, password: admin.password, displayName: admin.name })).localId;
  // validSince signs out every device that used the old password
  if (found) await post(`${auth}:update`, { localId: uid, password: admin.password, validSince: String(now) });

  const text = (stringValue) => ({ stringValue });
  await send(`https://firestore.googleapis.com/v1/projects/${key.project_id}/databases/(default)/documents/users/${uid}`, {
    method: 'PATCH', headers, body: JSON.stringify({ fields: { name: text(admin.name), email: text(admin.email), role: text('owner'), active: { booleanValue: true } } }),
  });
  return found ? 'updated' : 'created';
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  try {
    const env = readEnv(), admin = readAdmin(env), path = env.FIREBASE_SERVICE_ACCOUNT || 'service-account.json';
    if (!admin) throw new Error('Fill in ADMIN_EMAIL and ADMIN_PASSWORD in .env.local first.');
    if (!existsSync(path)) throw new Error(`${path} was not found. Download it from Firebase console > Project settings > Service accounts.`);
    const key = JSON.parse(readFileSync(path, 'utf8'));
    if (env.VITE_FIREBASE_PROJECT_ID && env.VITE_FIREBASE_PROJECT_ID !== key.project_id) throw new Error(`The key file is for ${key.project_id}, but .env.local uses ${env.VITE_FIREBASE_PROJECT_ID}.`);
    console.log(`Owner login ${await createOwner(admin, key)}. Sign in at /admin.`);
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
