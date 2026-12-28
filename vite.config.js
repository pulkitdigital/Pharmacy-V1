import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { pbkdf2Sync, randomBytes } from 'node:crypto';
import { readAdmin } from './scripts/adminEnv.js';

/** Asks for the data file along with the page, instead of after the main script has run. Search is ready sooner on slow phones. */
const preloadData = (live) => ({
  name: 'preload-data',
  transformIndexHtml(html, { bundle }) {
    const chunk = Object.values(bundle || {}).find((f) => f.name === (live ? 'cloudPublic' : 'local') && f.type === 'chunk');
    if (!chunk) return html;
    return [chunk.fileName, ...chunk.imports].filter((f) => !html.includes(f)).map((f) => ({ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: `/${f}` }, injectTo: 'head' }));
  },
});

/** The owner's login for use without Firebase. Only a salted hash reaches the browser, never the password. */
function localAdmin() {
  const admin = readAdmin();
  if (!admin) return null;
  const salt = randomBytes(16).toString('hex');
  return { email: admin.email, name: admin.name, salt, hash: pbkdf2Sync(admin.password, salt, 600000, 32, 'sha256').toString('hex') };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const live = Boolean(env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID);
  return { plugins: [react(), preloadData(live)], define: { __LOCAL_ADMIN__: JSON.stringify(live ? null : localAdmin()) } };
});
