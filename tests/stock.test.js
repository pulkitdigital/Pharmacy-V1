import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../src/lib/stock.js';

const now = new Date(2026, 11, 28);
const b = (id, expiry, qty, x = {}) => ({ id, batchNo: id.toUpperCase(), expiry, qty, rate: 10, price: 14, mrp: 15, ...x });
const med = (batches, x = {}) => ({ id: 'm', name: 'Para', company: 'A', pack: '10', minStock: 5, schedule: '', batches, qty: S.totalQty(batches), ...x });

test('expiry formats', () => {
  for (const v of ['2027-08', '08/27', '8-2027', '31/08/2027', 'Aug-27', 'August 2027', new Date(Date.UTC(2027, 7, 1))]) assert.equal(S.parseExpiry(v), '2027-08', String(v));
  for (const v of ['', '13/2027', 'soon', null]) assert.equal(S.parseExpiry(v), '');
});
test('a batch is sellable to the last day of its month', () => {
  assert.equal(S.isExpired({ expiry: '2026-12' }, now), false);
  assert.equal(S.daysToExpiry('2026-12', now), 3);
  assert.equal(S.isExpired({ expiry: '2026-11' }, now), true);
});
test('sale uses first expiry first and skips expired stock', () => {
  const m = med([b('late', '2028-01', 10), b('old', '2026-11', 50), b('soon', '2027-02', 4)]);
  const r = S.applyMovement(m, { type: 'sale', qty: 6 }, now);
  assert.deepEqual(r.used, [{ batchNo: 'SOON', qty: 4 }, { batchNo: 'LATE', qty: 2 }]);
  assert.equal(r.medicine.qty, 58);
  assert.equal(m.batches[0].qty, 10);
  assert.throws(() => S.applyMovement(m, { type: 'sale', qty: 15 }, now), /Only 14/);
  assert.throws(() => S.applyMovement(m, { type: 'sale', qty: 1, batchId: 'old' }, now), /expired/);
});
test('purchase adds, merges and validates', () => {
  const p = { type: 'purchase', batchNo: ' x1 ', expiry: '08/2027', qty: 5, rate: 8, mrp: 12, price: '' };
  const one = S.applyMovement(med([]), p, now).medicine;
  assert.equal(one.batches[0].batchNo, 'X1'); assert.equal(one.batches[0].price, 12);
  assert.equal(S.applyMovement(one, p, now).medicine.batches[0].qty, 10);
  assert.throws(() => S.applyMovement(one, { ...p, expiry: '09/2027' }, now), /already saved/);
  assert.throws(() => S.applyMovement(one, { ...p, price: 13 }, now), /more than MRP/);
  for (const qty of [0, -1, 1.5, '', 'x']) assert.throws(() => S.applyMovement(one, { ...p, qty }, now));
});
test('batch entries', () => {
  const m = med([b('a', '2027-05', 5)]);
  assert.equal(S.applyMovement(m, { type: 'adjust', batchId: 'a', qty: 0 }, now).medicine.qty, 0);
  assert.equal(S.applyMovement(m, { type: 'customer_return', batchId: 'a', qty: 2 }, now).medicine.qty, 7);
  assert.throws(() => S.applyMovement(m, { type: 'expired', batchId: 'a', qty: 9 }, now), /only 5/);
  assert.throws(() => S.applyMovement(m, { type: 'expired', qty: 1 }, now), /Choose a batch/);
});
test('purchase rate never reaches a retail website', () => {
  const m = med([b('a', '2027-05', 50), b('x', '2026-01', 9)], { schedule: 'H1', rack: 'SECRET' });
  const r = S.toPublic(m, 'retail', now);
  assert.ok(!('ptr' in r) && !JSON.stringify(r).includes('SECRET'));
  assert.equal(r.q, 50); assert.equal(r.rx, 1); assert.equal(r.s, 'ok');
  const h = S.toPublic(m, 'hospital', now);
  assert.equal(h.ptr, 10); assert.equal(h.ptc, 14);
});
test('alerts', () => {
  const a = S.alerts([med([b('a', '2027-01', 3)]), med([b('x', '2026-10', 4)]), med([])], now);
  assert.deepEqual([a.low.length, a.out.length, a.expired.length, a.expiring.length], [1, 2, 1, 1]);
});
test('import plan', () => {
  const old = med([b('a', '2027-05', 5)], { name: 'Old', rack: 'R1' });
  const gone = med([b('g', '2027-05', 5)], { name: 'Gone' });
  const head = ['Item Name', 'Company', 'Packing', 'Batch No', 'Exp', 'Closing Stock', 'MRP'];
  const rows = [head, ['Old', 'A', '10', 'a', '05/27', 9, 15], ['New', 'B', '', 'n1', '06/27', '3', 20], ['New', 'B', '', 'n2', '07/27', 4, 20],
    ['Bad', 'B', '', 'n', 'zz', 1, 1], ['', '', '', '', '', '', '']];
  const p = S.planImport(rows, [old, gone], { zeroMissing: true });
  assert.equal(p.add.length, 1); assert.equal(p.add[0].qty, 7);
  assert.equal(p.update[0].qty, 9); assert.equal(p.update[0].id, 'm'); assert.equal(p.update[0].rack, 'R1');
  assert.equal(p.update[0].batches[0].rate, 10, 'keeps the saved purchase rate when the file has none');
  assert.equal(p.zero[0].qty, 0);
  assert.deepEqual(p.errors.map((e) => e.row), [5]);
  assert.equal(S.planImport([head, ['Old', 'A', '10', 'A', '05/27', 9, 15]], [p.update[0]]).same, 1, 'an unchanged medicine is not saved again');
  assert.throws(() => S.planImport([['x']], []), /not found/);
});
test('csv formula text is neutralised', () => { assert.equal(S.csvSafe('=1+1'), "'=1+1"); assert.equal(S.csvSafe(5), 5); });
test('FSDA checklist', () => { assert.equal(S.missingDetails({}).length, 8); });
