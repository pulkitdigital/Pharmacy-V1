import { initializeApp, deleteApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut as fbSignOut, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, collection, getDoc, getDocs, setDoc, deleteDoc, onSnapshot, query, orderBy, limit, runTransaction, writeBatch, updateDoc } from 'firebase/firestore';
import { app } from './app.js';
import { firebaseConfig } from './config.js';
import { applyMovement, uid } from '../lib/stock.js';

const auth = getAuth(app);
// The browser keeps a copy, so reopening the admin panel re-reads only what changed
const db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
const by = () => auth.currentUser?.email || '';

const message = (e) => {
  const map = {
    'auth/invalid-credential': 'Email or password is wrong.', 'auth/too-many-requests': 'Too many tries. Wait a few minutes and try again.',
    'auth/email-already-in-use': 'This email already has a login.', 'auth/weak-password': 'Use at least 6 characters in the password.',
    'auth/invalid-email': 'Enter a valid email.', 'permission-denied': 'Your login does not have permission for this.',
    'resource-exhausted': "Today's free Firebase limit is used up. Try again tomorrow or upgrade the Firebase plan.",
    unavailable: 'No internet connection. Check it and try again.',
  };
  return new Error(map[e.code] || e.message);
};
const safe = (fn) => async (...a) => { try { return await fn(...a); } catch (e) { throw message(e); } };

export function onUser(cb) {
  return onAuthStateChanged(auth, async (u) => {
    if (!u) return cb(null);
    try {
      const p = (await getDoc(doc(db, 'users', u.uid))).data();
      if (p?.active) return cb({ uid: u.uid, email: u.email, name: p.name, role: p.role });
      await fbSignOut(auth);
      cb(null, 'This login has no access. Ask the pharmacy owner to turn it on.');
    } catch (e) { cb(null, message(e).message); }
  });
}
export const signIn = safe((email, password) => signInWithEmailAndPassword(auth, email, password));
export const signOut = () => fbSignOut(auth);
export const resetPassword = safe((email) => sendPasswordResetEmail(auth, email));

export const watchContent = (cb, fail) => onSnapshot(doc(db, 'site', 'content'), (s) => cb(s.exists() ? s.data() : null), (e) => fail(message(e)));
export const saveContent = safe((c) => setDoc(doc(db, 'site', 'content'), c));

export const watchMedicines = (cb, fail) => onSnapshot(collection(db, 'medicines'), (s) => cb(s.docs.map((d) => ({ ...d.data(), id: d.id }))), (e) => fail(message(e)));
/** Saves details only. Quantity changes go through recordMovement so history stays complete. */
export const saveMedicine = safe(async (id, details) => {
  if (id) return updateDoc(doc(db, 'medicines', id), details);
  await setDoc(doc(db, 'medicines', uid()), { ...details, batches: [], qty: 0 });
});
export const deleteMedicine = safe((id) => deleteDoc(doc(db, 'medicines', id)));

export const recordMovement = safe((id, mv) => runTransaction(db, async (t) => {
  const ref = doc(db, 'medicines', id);
  const s = await t.get(ref);
  if (!s.exists()) throw new Error('This medicine was deleted.');
  const r = applyMovement({ ...s.data(), id }, mv);
  t.update(ref, { batches: r.medicine.batches, qty: r.medicine.qty });
  t.set(doc(db, 'movements', uid()), { medicineId: id, name: r.medicine.name, type: mv.type, used: r.used, party: mv.party || '', note: mv.note || '', at: Date.now(), by: by() });
}));

export const saveImport = safe(async (list, summary, onProgress) => {
  for (let i = 0; i < list.length; i += 400) {
    const w = writeBatch(db);
    for (const { id, ...m } of list.slice(i, i + 400)) w.set(doc(db, 'medicines', id), m);
    await w.commit();
    onProgress?.(Math.min(i + 400, list.length));
  }
  await setDoc(doc(db, 'movements', uid()), { type: 'import', name: summary, used: [], party: '', note: '', at: Date.now(), by: by() });
});

export const watchMovements = (cb, fail) => onSnapshot(query(collection(db, 'movements'), orderBy('at', 'desc'), limit(200)), (s) => cb(s.docs.map((d) => ({ id: d.id, ...d.data() }))), (e) => fail(message(e)));

export const watchPublished = (cb, fail) => onSnapshot(doc(db, 'publicStock', 'meta'), (s) => cb(s.data()?.publishedAt || 0), (e) => fail(message(e)));
/** Everything is written together, so visitors never see a half-updated list. */
export const publishStock = safe(async (items, type) => {
  const old = (await getDoc(doc(db, 'publicStock', 'meta'))).data()?.chunks || 0;
  const chunks = Math.ceil(items.length / 1000);
  const w = writeBatch(db);
  for (let i = 0; i < chunks; i++) w.set(doc(db, 'publicStock', `part-${i}`), { items: items.slice(i * 1000, (i + 1) * 1000) });
  for (let i = chunks; i < old; i++) w.delete(doc(db, 'publicStock', `part-${i}`));
  w.set(doc(db, 'publicStock', 'meta'), { publishedAt: Date.now(), chunks, count: items.length, type });
  await w.commit();
});

export const getStaff = safe(async () => (await getDocs(collection(db, 'users'))).docs.map((d) => ({ uid: d.id, ...d.data() })));
/** A second Firebase app creates the login, so the owner stays signed in. */
export const addStaff = safe(async ({ name, email, password, role }) => {
  const second = initializeApp(firebaseConfig, `new-login-${Date.now()}`);
  try {
    const { user } = await createUserWithEmailAndPassword(getAuth(second), email, password);
    await setDoc(doc(db, 'users', user.uid), { name, email, role, active: true });
  } finally { await deleteApp(second); }
});
export const updateStaff = safe((id, patch) => updateDoc(doc(db, 'users', id), patch));
