import { memo, useDeferredValue, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { csvSafe, daysToExpiry, medicineKey, MOVEMENTS, sellableQty, showExpiry, stockState } from '../lib/stock.js';
import { rupees } from '../lib/content.js';
import { Dialog, Field, download, formData, useAction, useShop } from './ui.jsx';

const FILTERS = [['', 'All stock'], ['low', 'Low stock'], ['out', 'Out of stock'], ['expiring', 'Expiring in 90 days or expired']];
const byName = new Intl.Collator('en').compare;
const LABEL = { ok: 'In stock', low: 'Low', out: 'Out' };

export default function Medicines() {
  const { medicines } = useShop();
  const [params, setParams] = useSearchParams();
  const [text, setText] = useState(''), [filter, setFilter] = useState(''), [show, setShow] = useState(100), [edit, setEdit] = useState(null);
  const openId = params.get('open'), opened = medicines.find((m) => m.id === openId);
  // Sorted once, when the stock changes, so typing only has to filter
  const all = useMemo(() => medicines.map((m) => [m, `${m.name} ${m.generic} ${m.company} ${m.rack} ${m.batches.map((b) => b.batchNo).join(' ')}`.toLowerCase()]).sort((a, b) => byName(a[0].name, b[0].name)), [medicines]);
  const typed = useDeferredValue(text);
  const list = useMemo(() => {
    const words = typed.toLowerCase().split(/\s+/).filter(Boolean);
    return all.filter(([m, t]) => {
      if (!words.every((w) => t.includes(w))) return false;
      if (filter === 'expiring') return m.batches.some((b) => b.qty > 0 && daysToExpiry(b.expiry) <= 90);
      return !filter || stockState(m) === filter;
    }).map(([m]) => m);
  }, [all, typed, filter]);
  const exportCsv = async () => {
    const Papa = (await import('papaparse')).default;
    const rows = medicines.flatMap((m) => (m.batches.length ? m.batches : [null]).map((b) => [m.name, m.generic, m.company, m.pack, m.category, m.schedule, m.rack, m.minStock, b?.batchNo, b && showExpiry(b.expiry), b?.qty ?? 0, b?.rate, b?.price, b?.mrp].map(csvSafe)));
    download('stock.csv', Papa.unparse([['Medicine name', 'Generic name', 'Manufacturer', 'Pack', 'Category', 'Schedule', 'Rack', 'Minimum stock', 'Batch', 'Expiry', 'Quantity', 'Purchase rate', 'Selling price', 'MRP'], ...rows]));
  };
  return (
    <>
      <div className="title-row"><h1>Medicines and stock</h1><div><button className="btn line" onClick={exportCsv} disabled={!medicines.length}>Download CSV</button><button className="btn" onClick={() => setEdit({})}>Add medicine</button></div></div>
      <div className="filters"><label className="grow">Name, salt, batch or rack<input type="search" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <label>Show<select value={filter} onChange={(e) => setFilter(e.target.value)}>{FILTERS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label></div>
      {medicines.length > 0 && <p className="count" role="status">{list.length.toLocaleString('en-IN')} {list.length === 1 ? 'medicine' : 'medicines'}</p>}
      {list.length ? <Rows list={list} show={show} open={setParams} /> : <p className="none">{medicines.length ? 'No medicine matches this search.' : 'No medicines yet. Add one here, or import your full list from Excel.'}</p>}
      {list.length > show && <button className="btn line more" onClick={() => setShow(show + 100)}>Show more ({list.length - show} left)</button>}
      {opened && <Stock key={opened.id} m={opened} onClose={() => setParams({})} onEdit={() => { setParams({}); setEdit(opened); }} />}
      {edit && <Edit m={edit} onClose={() => setEdit(null)} />}
    </>
  );
}

const Rows = memo(function Rows({ list, show, open }) {
  return (
    <div className="box"><table className="cards stocklist"><thead><tr><th>Medicine</th><th>Salt and pack</th><th>Manufacturer</th><th>Rack</th><th>Next expiry</th><th className="num">Can sell</th><th>Status</th><th><span className="sr">Open</span></th></tr></thead>
      <tbody>{list.slice(0, show).map((m) => {
        const next = m.batches.filter((b) => b.qty > 0).map((b) => b.expiry).sort()[0], s = stockState(m);
        return <tr key={m.id}><td data-main><b>{m.name}</b></td><td className="soft">{[m.generic, m.pack].filter(Boolean).join(', ')}</td><td className="soft co">{m.company}</td><td data-l="Rack">{m.rack}</td>
          <td data-l="Expiry" className={next && daysToExpiry(next) <= 90 ? 'warn' : ''}>{showExpiry(next)}</td><td data-l="Can sell" className="num">{sellableQty(m)}</td><td className="st"><span className={`status ${s}`}>{LABEL[s]}</span></td>
          <td><button className="btn line" onClick={() => open({ open: m.id })} aria-label={`Update stock of ${m.name}`}>Update</button></td></tr>;
      })}</tbody></table></div>
  );
});

function Stock({ m, onClose, onEdit }) {
  const { api } = useShop();
  const [type, setType] = useState('purchase'), [busy, run] = useAction(), [n, setN] = useState(0);
  const inUse = m.batches.filter((b) => b.qty > 0), needBatch = !['purchase', 'sale'].includes(type);
  const choices = ['customer_return', 'adjust'].includes(type) ? m.batches : inUse;
  const submit = async (e) => { const f = formData(e); if (await run(() => api.recordMovement(m.id, { ...f, type }), 'Stock updated')) setN(n + 1); };
  return (
    <Dialog title={m.name} onClose={onClose}>
      <p className="sub">{[m.generic, m.pack, m.company].filter(Boolean).join(', ')} <button className="link" onClick={onEdit}>Edit details</button></p>
      {m.batches.length > 0 && <div className="scroll"><table><thead><tr><th>Batch</th><th>Expiry</th><th className="num">Qty</th><th className="num">Purchase rate</th><th className="num">Selling price</th><th className="num">MRP</th></tr></thead>
        <tbody>{[...m.batches].sort((a, b) => a.expiry.localeCompare(b.expiry)).map((b) => { const d = daysToExpiry(b.expiry); return <tr key={b.id} className={b.qty ? '' : 'dim'}><td>{b.batchNo}</td><td className={d <= 90 ? 'warn' : ''}>{showExpiry(b.expiry)}{d < 0 && ' expired'}</td><td className="num">{b.qty}</td><td className="num">{rupees(b.rate)}</td><td className="num">{rupees(b.price)}</td><td className="num">{rupees(b.mrp)}</td></tr>; })}</tbody></table></div>}
      <form key={`${type}-${n}`} className="grid pairs" onSubmit={submit}>
        <Field label="What happened" wide><select value={type} onChange={(e) => setType(e.target.value)}>{Object.entries(MOVEMENTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        {type === 'purchase' && <>
          <Field label="Batch number"><input name="batchNo" required maxLength={30} list="batches" /></Field><datalist id="batches">{m.batches.map((b) => <option key={b.id} value={b.batchNo} />)}</datalist>
          <Field label="Expiry (MM/YYYY)"><input name="expiry" required placeholder="08/2027" maxLength={10} /></Field>
        </>}
        {type !== 'purchase' && <Field label="Batch"><select name="batchId" required={needBatch} defaultValue="">{<option value="">{needBatch ? 'Choose a batch' : 'Automatic, first to expire first'}</option>}{choices.map((b) => <option key={b.id} value={b.id}>{b.batchNo}, exp {showExpiry(b.expiry)}, {b.qty} left</option>)}</select></Field>}
        <Field label={type === 'adjust' ? 'Actual count on the shelf' : 'Quantity'}><input name="qty" type="number" inputMode="numeric" min={type === 'adjust' ? 0 : 1} step="1" required /></Field>
        {type === 'purchase' && <>
          <Field label="Purchase rate"><input name="rate" type="number" inputMode="decimal" min="0" step="0.01" required /></Field>
          <Field label="MRP"><input name="mrp" type="number" inputMode="decimal" min="0" step="0.01" required /></Field>
          <Field label="Selling price" help="Leave empty to use MRP"><input name="price" type="number" inputMode="decimal" min="0" step="0.01" /></Field>
        </>}
        {['purchase', 'supplier_return'].includes(type) && <Field label="Supplier"><input name="party" maxLength={80} /></Field>}
        <Field label="Note"><input name="note" maxLength={140} placeholder={type === 'purchase' ? 'Invoice number' : ''} /></Field>
        <div className="wide"><button className="btn" disabled={busy}>{busy ? 'Saving' : 'Save entry'}</button></div>
      </form>
    </Dialog>
  );
}

function Edit({ m, onClose }) {
  const { api, medicines, owner, toast } = useShop();
  const [busy, run] = useAction(), [sure, setSure] = useState(false);
  const submit = async (e) => {
    const f = formData(e);
    const d = { ...Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.trim()])), minStock: Math.max(0, Math.floor(Number(f.minStock) || 0)) };
    if (!d.name) return toast('Enter the medicine name.', true);
    if (medicines.some((x) => x.id !== m.id && medicineKey(x) === medicineKey(d))) return toast('This medicine is already in the list with the same manufacturer and pack.', true);
    if (await run(() => api.saveMedicine(m.id, d), m.id ? 'Details saved' : 'Medicine added')) onClose();
  };
  return (
    <Dialog title={m.id ? 'Edit medicine' : 'Add medicine'} onClose={onClose}>
      <form className="grid" onSubmit={submit}>
        <Field label="Medicine name" wide><input name="name" defaultValue={m.name} required maxLength={120} /></Field>
        <Field label="Generic or salt name" wide><input name="generic" defaultValue={m.generic} maxLength={160} /></Field>
        <Field label="Manufacturer"><input name="company" defaultValue={m.company} maxLength={80} /></Field>
        <Field label="Pack"><input name="pack" defaultValue={m.pack} maxLength={40} placeholder="10 tablets" /></Field>
        <Field label="Category"><input name="category" defaultValue={m.category} maxLength={30} list="cats" /></Field><datalist id="cats">{['Tablet', 'Capsule', 'Syrup', 'Injection', 'Ointment', 'Drops', 'Inhaler', 'Device'].map((c) => <option key={c} value={c} />)}</datalist>
        <Field label="Schedule"><select name="schedule" defaultValue={m.schedule || ''}><option value="">None</option><option>H</option><option>H1</option><option>X</option></select></Field>
        <Field label="Rack"><input name="rack" defaultValue={m.rack} maxLength={20} /></Field>
        <Field label="Minimum stock" help="You get a low stock alert at this number"><input name="minStock" type="number" min="0" step="1" defaultValue={m.minStock ?? 0} /></Field>
        <div className="wide row"><button className="btn" disabled={busy}>{busy ? 'Saving' : m.id ? 'Save details' : 'Add medicine'}</button>
          {m.id && owner && <button type="button" className="link danger" disabled={busy} onClick={async () => { if (!sure) return setSure(true); if (await run(() => api.deleteMedicine(m.id), 'Medicine deleted')) onClose(); }}>{sure ? `Delete ${m.name} and its ${m.qty} units? Click again to confirm` : 'Delete medicine'}</button>}</div>
      </form>
    </Dialog>
  );
}
