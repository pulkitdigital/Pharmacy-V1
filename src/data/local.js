// Demo mode. Same functions as the Firebase files, but data stays in this browser.
import { applyMovement, publicList, uid } from '../lib/stock.js';
import { LOCAL_ADMIN } from './config.js';
import { demoContent, demoMedicines } from './demo.js';

const KEY = 'pharmacy-demo-v1';
const channel = 'BroadcastChannel' in window ? new BroadcastChannel(KEY) : null;
let state = load();
const listeners = new Set();

function fresh() {
  const medicines = demoMedicines();
  return {
    content: demoContent, medicines, movements: [],
    published: { publishedAt: Date.now(), type: 'retail', items: publicList(medicines, 'retail') },
    staff: LOCAL_ADMIN ? [] : [{ uid: 'owner', name: 'Demo owner', email: 'owner@demo.in', password: 'demo123', role: 'owner', active: true },
      { uid: 'staff', name: 'Demo staff', email: 'staff@demo.in', password: 'demo123', role: 'staff', active: true }],
    session: null,
  };
}
function load() { return withOwner(read()); }
function read() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    // A browser that still holds the first sample photos gets the current ones
    if (s?.content.banner === '/demo/counter.jpg') s.content = { ...s.content, banner: demoContent.banner, photos: demoContent.photos };
    return s || fresh();
  } catch { return fresh(); }
}
/** With a login in .env.local, that owner replaces the sample logins. Changing the email there signs the old one out. */
function withOwner(s) {
  if (!LOCAL_ADMIN) return s.staff.some((u) => u.uid === 'env-owner') ? { ...s, staff: fresh().staff, session: null } : s;
  const owner = { uid: 'env-owner', name: LOCAL_ADMIN.name, email: LOCAL_ADMIN.email, role: 'owner', active: true };
  const old = s.staff.find((u) => u.uid === 'env-owner');
  return { ...s, staff: [owner, ...s.staff.filter((u) => !['owner', 'staff', 'env-owner'].includes(u.uid) && u.email !== owner.email)], session: old?.email === owner.email ? s.session : null };
}
async function matches(password) {
  if (!globalThis.crypto?.subtle) throw new Error('Open this page on localhost or an https address to sign in.');
  const text = (t) => new TextEncoder().encode(t), key = await crypto.subtle.importKey('raw', text(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: text(LOCAL_ADMIN.salt), iterations: 600000 }, key, 256);
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('') === LOCAL_ADMIN.hash;
}
function commit(patch) {
  const next = { ...state, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(next)); }
  catch { throw new Error('This browser has no space left for demo data. Use smaller or fewer photos.'); }
  state = next;
  channel?.postMessage(1);
  listeners.forEach((f) => f());
}
if (channel) channel.onmessage = () => { state = load(); listeners.forEach((f) => f()); };
const watch = (pick) => (cb) => {
  let last; const run = () => { const v = pick(state); if (v !== last) { last = v; cb(v); } };
  listeners.add(run); run(); return () => listeners.delete(run);
};
const current = (s) => s.staff.find((u) => u.uid === s.session && u.active) || null;
const by = () => current(state)?.email || '';

export const getContent = async () => state.content;
export const getPublicStock = async () => state.published;
export const onUser = watch(current);
export async function signIn(email, password) {
  const u = state.staff.find((x) => x.email === email.trim().toLowerCase());
  if (!u || !(u.uid === 'env-owner' ? await matches(password) : u.password === password)) throw new Error('Email or password is wrong.');
  if (!u.active) throw new Error('This login has no access. Ask the pharmacy owner to turn it on.');
  commit({ session: u.uid });
}
export const signOut = async () => commit({ session: null });
export const resetPassword = async () => { throw new Error('Password emails work only after Firebase is connected.' + (LOCAL_ADMIN ? ' To change this password, edit .env.local and restart.' : '')); };
export const watchContent = watch((s) => s.content);
export const saveContent = async (content) => commit({ content });
export const watchMedicines = watch((s) => s.medicines);
export const saveMedicine = async (id, d) => commit({ medicines: id ? state.medicines.map((m) => (m.id === id ? { ...m, ...d } : m)) : [...state.medicines, { id: uid(), ...d, batches: [], qty: 0 }] });
export const deleteMedicine = async (id) => commit({ medicines: state.medicines.filter((m) => m.id !== id) });
const log = (x) => [{ id: uid(), party: '', note: '', used: [], at: Date.now(), by: by(), ...x }, ...state.movements].slice(0, 200);
export async function recordMovement(id, mv) {
  const m = state.medicines.find((x) => x.id === id);
  if (!m) throw new Error('This medicine was deleted.');
  const r = applyMovement(m, mv);
  commit({ medicines: state.medicines.map((x) => (x.id === id ? r.medicine : x)), movements: log({ medicineId: id, name: m.name, type: mv.type, used: r.used, party: mv.party || '', note: mv.note || '' }) });
}
export async function saveImport(list, summary) {
  const map = new Map(state.medicines.map((m) => [m.id, m]));
  list.forEach((m) => map.set(m.id, m));
  commit({ medicines: [...map.values()], movements: log({ type: 'import', name: summary }) });
}
export const watchMovements = watch((s) => s.movements);
export const watchPublished = watch((s) => s.published.publishedAt);
export const publishStock = async (items, type) => commit({ published: { publishedAt: Date.now(), type, items } });
export const getStaff = async () => state.staff.map(({ password, ...u }) => u);
export async function addStaff({ name, email, password, role }) {
  email = email.trim().toLowerCase();
  if (state.staff.some((u) => u.email === email)) throw new Error('This email already has a login.');
  commit({ staff: [...state.staff, { uid: uid(), name, email, password, role, active: true }] });
}
export const updateStaff = async (id, patch) => commit({ staff: state.staff.map((u) => (u.uid === id ? { ...u, ...patch } : u)) });
export const resetDemo = async () => commit({ ...fresh(), session: state.session });
