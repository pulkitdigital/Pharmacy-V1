import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { readAdmin } from '../scripts/adminEnv.js';
import { createOwner } from '../scripts/create-owner.js';

const admin = { email: 'owner@example.com', password: 'long enough $1', name: 'Owner' };
const key = { project_id: 'shop', client_email: 'x@shop.iam', private_key: generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey.export({ type: 'pkcs8', format: 'pem' }) };
const google = (users) => {
  const calls = [];
  const call = async (url, o) => { calls.push([url, String(o.body)]); return Response.json(url.includes('/token') ? { access_token: 't' } : url.endsWith(':lookup') ? { users } : { localId: 'u1' }); };
  return { calls, call };
};

test('admin login from env: empty, incomplete, weak and complete', () => {
  assert.equal(readAdmin({}), null);
  assert.throws(() => readAdmin({ ADMIN_PASSWORD: 'something long' }), /ADMIN_EMAIL/);
  assert.throws(() => readAdmin({ ADMIN_EMAIL: 'a@b.in', ADMIN_PASSWORD: 'short' }), /8 characters/);
  assert.deepEqual(readAdmin({ ADMIN_EMAIL: ' Owner@Example.com ', ADMIN_PASSWORD: admin.password }), admin);
});
test('create-owner makes a new login and its owner record', async () => {
  const g = google(undefined);
  assert.equal(await createOwner(admin, key, g.call), 'created');
  assert.equal(JSON.parse(g.calls[2][1]).password, admin.password);
  const [url, body] = g.calls.at(-1);
  assert.match(url, /documents\/users\/u1$/);
  assert.equal(JSON.parse(body).fields.role.stringValue, 'owner');
});
test('create-owner changes the password of an existing login', async () => {
  const g = google([{ localId: 'old' }]);
  assert.equal(await createOwner(admin, key, g.call), 'updated');
  assert.match(g.calls[2][0], /accounts:update$/);
  assert.match(g.calls.at(-1)[0], /users\/old$/);
});
