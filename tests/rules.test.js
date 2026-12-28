// Run with: npm run test:rules (needs Java and firebase-tools)
import test, { before, after } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';

let env; const db = {};
const med = { name: 'X', batches: [], qty: 0 };
before(async () => {
  env = await initializeTestEnvironment({ projectId: 'demo-pharmacy', firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8085 } });
  await env.withSecurityRulesDisabled(async (c) => {
    const d = c.firestore();
    await setDoc(doc(d, 'users/o'), { role: 'owner', active: true });
    await setDoc(doc(d, 'users/s'), { role: 'staff', active: true });
    await setDoc(doc(d, 'users/x'), { role: 'staff', active: false });
    await setDoc(doc(d, 'medicines/m'), med);
    await setDoc(doc(d, 'movements/v'), { by: 's@x.in' });
  });
  for (const u of ['o', 's', 'x', 'stranger']) db[u] = env.authenticatedContext(u, { email: `${u}@x.in` }).firestore();
  db.visitor = env.unauthenticatedContext().firestore();
});
after(() => env.cleanup());

test('visitors read only the public data', async () => {
  await assertSucceeds(getDoc(doc(db.visitor, 'site/content')));
  await assertSucceeds(getDoc(doc(db.visitor, 'publicStock/meta')));
  await assertFails(getDoc(doc(db.visitor, 'medicines/m')));
  await assertFails(setDoc(doc(db.visitor, 'site/content'), {}));
});
test('logins without access, or turned off, see nothing private', async () => {
  for (const u of ['stranger', 'x']) await assertFails(getDoc(doc(db[u], 'medicines/m')));
  await assertFails(setDoc(doc(db.stranger, 'users/stranger'), { role: 'owner', active: true }));
});
test('staff manage stock but not content, logins or deletes', async () => {
  await assertSucceeds(setDoc(doc(db.s, 'medicines/n'), med));
  await assertFails(setDoc(doc(db.s, 'medicines/n'), { ...med, qty: -1 }));
  await assertFails(deleteDoc(doc(db.s, 'medicines/n')));
  await assertFails(setDoc(doc(db.s, 'site/content'), {}));
  await assertFails(updateDoc(doc(db.s, 'users/s'), { role: 'owner' }));
  await assertSucceeds(setDoc(doc(db.s, 'movements/a'), { by: 's@x.in' }));
  await assertFails(setDoc(doc(db.s, 'movements/b'), { by: 'o@x.in' }));
});
test('nobody can change history; owner keeps own access', async () => {
  await assertFails(deleteDoc(doc(db.o, 'movements/v')));
  await assertSucceeds(deleteDoc(doc(db.o, 'medicines/m')));
  await assertFails(updateDoc(doc(db.o, 'users/o'), { active: false }));
  await assertSucceeds(updateDoc(doc(db.o, 'users/s'), { active: false }));
});
