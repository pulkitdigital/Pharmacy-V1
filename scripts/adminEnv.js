// Reads the owner's login from .env.local. The names have no VITE_ in front, so Vite never puts them in the website files.
import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

export function readEnv(dir = process.cwd()) {
  const file = (f) => { const p = `${dir}/${f}`; return existsSync(p) ? parseEnv(readFileSync(p, 'utf8')) : {}; };
  return { ...file('.env'), ...file('.env.local'), ...process.env };
}

/** null when no login is set. Throws when it is half filled or too weak. */
export function readAdmin(env = readEnv()) {
  const email = (env.ADMIN_EMAIL || '').trim().toLowerCase(), password = env.ADMIN_PASSWORD || '', name = (env.ADMIN_NAME || '').trim() || 'Owner';
  if (!email && !password) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('ADMIN_EMAIL in .env.local must be an email address.');
  if (password.length < 8) throw new Error('ADMIN_PASSWORD in .env.local must have at least 8 characters.');
  return { email, password, name };
}
