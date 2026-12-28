// All stock maths lives here. No React, no Firebase, so it can be unit tested.

export const MOVEMENTS = {
  purchase: 'Purchase (stock in)',
  sale: 'Sale (stock out)',
  customer_return: 'Customer return (stock in)',
  supplier_return: 'Return to supplier (stock out)',
  expired: 'Expired or damaged (stock out)',
  adjust: 'Correct the count',
};
export const STOCK_IN = ['purchase', 'customer_return'];
export const PRESCRIPTION = ['H', 'H1', 'X'];
export const EXPIRY_WARNING_DAYS = 90;
export const PUBLISH_EVERY_DAYS = 7;

const pad = (n) => String(n).padStart(2, '0');
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const clean = (v) => String(v ?? '').trim().replace(/\s+/g, ' ');

/** Accepts 2027-08, 08/27, 8-2027, 31/08/2027, Aug-27 or an Excel date. Returns YYYY-MM or ''. */
export function parseExpiry(value) {
  if (value instanceof Date && !isNaN(value)) return `${value.getUTCFullYear()}-${pad(value.getUTCMonth() + 1)}`;
  const s = clean(value);
  let y, m, x;
  if ((x = s.match(/^(\d{4})[-/.](\d{1,2})(?:[-/.]\d{1,2})?$/))) [, y, m] = x;
  else if ((x = s.match(/^(\d{1,2})[-/.](\d{4}|\d{2})$/))) [, m, y] = x;
  else if ((x = s.match(/^\d{1,2}[-/.](\d{1,2})[-/.](\d{4}|\d{2})$/))) [, m, y] = x;
  else if ((x = s.match(/^(?:\d{1,2}[-\s])?([a-z]{3})[a-z]*[-\s/.']*(\d{4}|\d{2})$/i))) {
    m = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').indexOf(x[1].toLowerCase()) + 1;
    y = x[2];
  } else return '';
  y = Number(y); m = Number(m);
  if (y < 100) y += 2000;
  return m >= 1 && m <= 12 && y >= 2000 && y <= 2099 ? `${y}-${pad(m)}` : '';
}

/** A medicine marked 2027-08 can be sold until the last day of August 2027. */
export function daysToExpiry(expiry, now = new Date()) {
  const [y, m] = expiry.split('-').map(Number);
  const last = Date.UTC(y, m, 0);
  return Math.round((last - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
}
export const isExpired = (b, now) => daysToExpiry(b.expiry, now) < 0;
export const showExpiry = (e) => (e ? `${e.slice(5)}/${e.slice(0, 4)}` : '');

/** Batches that can be sold, first to expire first. */
export const sellable = (m, now) =>
  m.batches.filter((b) => b.qty > 0 && !isExpired(b, now)).sort((a, b) => a.expiry.localeCompare(b.expiry));
export const sellableQty = (m, now) => sellable(m, now).reduce((s, b) => s + b.qty, 0);
export const totalQty = (batches) => batches.reduce((s, b) => s + b.qty, 0);

export function stockState(m, now) {
  const q = sellableQty(m, now);
  return q === 0 ? 'out' : q <= (m.minStock || 0) ? 'low' : 'ok';
}

export function alerts(medicines, now) {
  const out = [], low = [], expired = [], expiring = [];
  for (const m of medicines) {
    const st = stockState(m, now);
    if (st === 'out') out.push(m);
    if (st === 'low') low.push(m);
    for (const b of m.batches) {
      if (b.qty <= 0) continue;
      const d = daysToExpiry(b.expiry, now);
      if (d < 0) expired.push({ m, b, d });
      else if (d <= EXPIRY_WARNING_DAYS) expiring.push({ m, b, d });
    }
  }
  expiring.sort((a, b) => a.d - b.d);
  return { out, low, expired, expiring };
}

const wholeNumber = (v, label, min) => {
  const n = Number(v);
  if (v === '' || v == null || !Number.isInteger(n) || n < min) throw new Error(`${label} must be a whole number, ${min} or more.`);
  return n;
};
const money = (v, label) => {
  const n = Number(v);
  if (v === '' || v == null || !Number.isFinite(n) || n < 0) throw new Error(`Enter a valid ${label}.`);
  return Math.round(n * 100) / 100;
};
const checkRates = (rate, price, mrp) => {
  if (price > mrp) throw new Error('Selling price cannot be more than MRP.');
  if (rate > mrp) throw new Error('Purchase rate cannot be more than MRP.');
};

/** Applies one stock entry. Returns { medicine, used } or throws an Error with a message for the user. */
export function applyMovement(medicine, mv, now) {
  const batches = medicine.batches.map((b) => ({ ...b }));
  const qty = wholeNumber(mv.qty, 'Quantity', mv.type === 'adjust' ? 0 : 1);
  const used = [];
  const done = () => ({ medicine: { ...medicine, batches, qty: totalQty(batches) }, used });

  if (mv.type === 'purchase') {
    const batchNo = clean(mv.batchNo).toUpperCase();
    const expiry = parseExpiry(mv.expiry);
    if (!batchNo) throw new Error('Enter the batch number.');
    if (!expiry) throw new Error('Enter the expiry as month and year, for example 08/2027.');
    if (daysToExpiry(expiry, now) < 0) throw new Error('This batch has already expired.');
    const rate = money(mv.rate, 'purchase rate'), mrp = money(mv.mrp, 'MRP');
    const price = mv.price === '' || mv.price == null ? mrp : money(mv.price, 'selling price');
    checkRates(rate, price, mrp);
    const same = batches.find((b) => b.batchNo === batchNo);
    if (same && same.expiry !== expiry) throw new Error(`Batch ${batchNo} is already saved with expiry ${showExpiry(same.expiry)}.`);
    if (same) Object.assign(same, { qty: same.qty + qty, rate, price, mrp });
    else batches.push({ id: uid(), batchNo, expiry, qty, rate, price, mrp });
    used.push({ batchNo, qty });
    return done();
  }

  if (mv.type === 'sale' && !mv.batchId) {
    let left = qty;
    const available = sellableQty(medicine, now);
    if (available < qty) throw new Error(`Only ${available} available to sell.`);
    for (const s of sellable({ batches }, now)) {
      const take = Math.min(left, s.qty);
      s.qty -= take; left -= take;
      used.push({ batchNo: s.batchNo, qty: take });
      if (!left) break;
    }
    return done();
  }

  const b = batches.find((x) => x.id === mv.batchId);
  if (!b) throw new Error('Choose a batch.');
  if (mv.type === 'adjust') { used.push({ batchNo: b.batchNo, qty: qty - b.qty }); b.qty = qty; return done(); }
  if (mv.type === 'customer_return') { b.qty += qty; used.push({ batchNo: b.batchNo, qty }); return done(); }
  if (!MOVEMENTS[mv.type]) throw new Error('Choose the type of entry.');
  if (mv.type === 'sale' && isExpired(b, now)) throw new Error('This batch has expired and cannot be sold.');
  if (b.qty < qty) throw new Error(`Batch ${b.batchNo} has only ${b.qty} left.`);
  b.qty -= qty;
  used.push({ batchNo: b.batchNo, qty });
  return done();
}

/** What visitors see. Purchase rate leaves the admin panel only for hospital pharmacies. */
export function toPublic(m, type, now) {
  const now_ = sellable(m, now);
  const item = {
    n: m.name, g: m.generic || '', c: m.company || '', p: m.pack || '', k: m.category || '',
    q: totalQty(now_), s: stockState(m, now), rx: PRESCRIPTION.includes(m.schedule) ? 1 : 0,
  };
  const b = now_[0];
  if (b) {
    item.mrp = b.mrp;
    if (type === 'hospital') { item.ptr = b.rate; item.ptc = b.price; }
  }
  return item;
}
export const publicList = (medicines, type, now) =>
  medicines.map((m) => toPublic(m, type, now)).sort((a, b) => a.n.localeCompare(b.n));

export function searchPublic(items, text) {
  const words = clean(text).toLowerCase().split(' ').filter(Boolean);
  if (!words.length) return items;
  return items.filter((i) => { const t = `${i.n} ${i.g} ${i.c}`.toLowerCase(); return words.every((w) => t.includes(w)); });
}

// ---------- Import ----------
export const IMPORT_COLUMNS = {
  name: ['medicine name', 'brand name', 'brand', 'medicine', 'item name', 'product name', 'product', 'item', 'name', 'description'],
  generic: ['generic name', 'generic', 'salt', 'composition', 'salt name'],
  company: ['manufacturer', 'company', 'mfg', 'mfr', 'company name', 'mfg name'],
  pack: ['pack', 'packing', 'pack size', 'unit'],
  category: ['category', 'type', 'group'],
  schedule: ['schedule', 'sch'],
  rack: ['rack', 'shelf', 'location'],
  minStock: ['minimum stock', 'min stock', 'reorder level', 'min qty'],
  batchNo: ['batch', 'batch no', 'batch number', 'batch no.'],
  expiry: ['expiry', 'exp', 'expiry date', 'exp date', 'exp.'],
  qty: ['quantity', 'qty', 'stock', 'closing stock', 'current stock', 'balance'],
  rate: ['purchase rate', 'ptr', 'p.rate', 'purchase price', 'cost', 'pur rate'],
  price: ['selling price', 'ptc', 'sale rate', 'sale price', 's.rate'],
  mrp: ['mrp', 'm.r.p', 'm.r.p.'],
};
export const medicineKey = (m) => [m.name, m.company, m.pack].map((v) => clean(v).toLowerCase()).join('|');
export const DETAIL_FIELDS = ['name', 'generic', 'company', 'pack', 'category', 'schedule', 'rack', 'minStock'];

/** rows: array of arrays, first row holds headings. Returns a preview; nothing is saved here. */
export function planImport(rows, existing, { zeroMissing = false } = {}) {
  const head = (rows[0] || []).map((h) => clean(h).toLowerCase());
  const col = {};
  for (const [field, names] of Object.entries(IMPORT_COLUMNS)) {
    const i = names.map((n) => head.indexOf(n)).find((x) => x >= 0);
    if (i !== undefined) col[field] = i;
  }
  const missing = ['name', 'batchNo', 'expiry', 'qty', 'mrp'].filter((f) => !(f in col));
  if (missing.length) {
    const label = { name: 'Medicine name', batchNo: 'Batch', expiry: 'Expiry', qty: 'Quantity', mrp: 'MRP' };
    throw new Error(`These columns were not found: ${missing.map((f) => label[f]).join(', ')}. The first row must hold the column headings.`);
  }
  const errors = [], groups = new Map();
  rows.slice(1).forEach((r, i) => {
    if (!r || r.every((c) => clean(c) === '')) return;
    const get = (f) => (f in col ? r[col[f]] : '');
    try {
      const d = {};
      for (const f of DETAIL_FIELDS) if (f in col) d[f] = clean(get(f));
      if (!d.name) throw new Error('Medicine name is empty.');
      if (d.name.length > 120) throw new Error('Medicine name is longer than 120 letters.');
      if ('schedule' in d) d.schedule = d.schedule.toUpperCase().replace(/^SCH(EDULE)?\.?\s*/, '');
      if ('minStock' in d) d.minStock = d.minStock === '' ? 0 : wholeNumber(d.minStock, 'Minimum stock', 0);
      const batchNo = clean(get('batchNo')).toUpperCase();
      if (!batchNo) throw new Error('Batch is empty.');
      const expiry = parseExpiry(get('expiry'));
      if (!expiry) throw new Error('Expiry could not be read. Use MM/YYYY.');
      const qty = wholeNumber(get('qty'), 'Quantity', 0), mrp = money(get('mrp'), 'MRP');
      const rateCell = get('rate'), priceCell = get('price');
      const hasRate = clean(rateCell) !== '', hasPrice = clean(priceCell) !== '';
      const rate = hasRate ? money(rateCell, 'purchase rate') : 0;
      const price = hasPrice ? money(priceCell, 'selling price') : mrp;
      checkRates(rate, price, mrp);
      const key = medicineKey(d);
      const g = groups.get(key) || { details: d, batches: [] };
      const same = g.batches.find((b) => b.batchNo === batchNo);
      if (same) {
        if (same.expiry !== expiry) throw new Error(`Batch ${batchNo} appears twice with different expiry dates.`);
        same.qty += qty;
      } else g.batches.push({ id: uid(), batchNo, expiry, qty, rate, price, mrp, hasRate, hasPrice });
      groups.set(key, g);
    } catch (e) { errors.push({ row: i + 2, name: clean(get('name')), message: e.message }); }
  });

  const byKey = new Map(existing.map((m) => [medicineKey(m), m]));
  const add = [], update = [], zero = []; let same = 0;
  for (const [key, g] of groups) {
    const old = byKey.get(key);
    const batches = g.batches.map(({ hasRate, hasPrice, ...b }) => {
      const o = old?.batches.find((x) => x.batchNo === b.batchNo);
      return o ? { ...b, id: o.id, rate: hasRate ? b.rate : o.rate, price: hasPrice ? b.price : Math.min(o.price, b.mrp) } : b;
    });
    const base = { id: uid(), name: '', generic: '', company: '', pack: '', category: '', schedule: '', rack: '', minStock: 0 };
    const next = { ...base, ...old, ...g.details, batches, qty: totalQty(batches) };
    if (!old) add.push(next);
    else if (fingerprint(old) === fingerprint(next)) same++;
    else update.push(next);
  }
  if (zeroMissing) for (const [key, m] of byKey) {
    if (!groups.has(key) && m.qty > 0) zero.push({ ...m, batches: m.batches.map((b) => ({ ...b, qty: 0 })), qty: 0 });
  }
  return { add, update, zero, same, errors };
}
const fingerprint = (m) => JSON.stringify([
  DETAIL_FIELDS.map((f) => m[f] ?? ''),
  m.batches.map((b) => [b.batchNo, b.expiry, b.qty, b.rate, b.price, b.mrp]).sort((a, b) => (a[0] < b[0] ? -1 : 1)),
]);

/** Text that starts like a formula is made harmless before it reaches Excel. */
export const csvSafe = (v) => (typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? `'${v}` : v);

// ---------- FSDA checklist ----------
export function missingDetails(c) {
  const list = [];
  const need = (ok, text) => { if (!ok) list.push(text); };
  need(c?.name, 'Pharmacy name');
  need(c?.address, 'Pharmacy address');
  need(c?.licences?.some((l) => l.number), 'Drug licence number');
  need(c?.holderName, 'Licence holder name');
  need(c?.holderAddress, 'Licence holder address');
  need(c?.pharmacistName, 'Pharmacist name');
  need(c?.pharmacistReg, 'Pharmacist registration number');
  need(c?.pharmacistPhoto, 'Pharmacist photo');
  return list;
}
export const daysSince = (ms, now = Date.now()) => (ms ? Math.floor((now - ms) / 864e5) : Infinity);
