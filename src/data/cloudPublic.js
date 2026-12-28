import { getFirestore, doc, getDoc } from 'firebase/firestore/lite';
import { app } from './app.js';
const db = getFirestore(app);
export async function getContent() {
  const s = await getDoc(doc(db, 'site', 'content'));
  return s.exists() ? s.data() : null;
}
/** One read for the summary, then one per 1,000 medicines. */
export async function getPublicStock() {
  const meta = (await getDoc(doc(db, 'publicStock', 'meta'))).data();
  if (!meta) return { publishedAt: 0, items: [] };
  const parts = await Promise.all(Array.from({ length: meta.chunks }, (_, i) => getDoc(doc(db, 'publicStock', `part-${i}`))));
  return { publishedAt: meta.publishedAt, type: meta.type, items: parts.flatMap((p) => p.data()?.items || []) };
}
