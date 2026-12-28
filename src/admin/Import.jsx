import { useState } from 'react';
import { planImport } from '../lib/stock.js';
import { download, useAction, useShop } from './ui.jsx';

async function readFile(file) {
  if (/\.xlsx$/i.test(file.name)) {
    const mod = await import('read-excel-file/browser');
    const out = await (mod.readSheet || mod.default)(file);
    return Array.isArray(out[0]?.data) ? out[0].data : out;
  }
  if (/\.csv$/i.test(file.name)) {
    const Papa = (await import('papaparse')).default;
    return Papa.parse(await file.text(), { skipEmptyLines: true }).data;
  }
  throw new Error('Use an .xlsx or .csv file. If yours is .xls, open it in Excel and save it as .xlsx.');
}
const TEMPLATE = 'Medicine name,Generic name,Manufacturer,Pack,Category,Schedule,Rack,Minimum stock,Batch,Expiry,Quantity,Purchase rate,Selling price,MRP\r\nParacetamol 650,Paracetamol 650 mg,Demo Pharma,15 tablets,Tablet,,A1,20,PX101,08/2028,100,18,26,30\r\n';

export default function Import() {
  const { api, medicines } = useShop();
  const [rows, setRows] = useState(null), [name, setName] = useState(''), [zero, setZero] = useState(false), [plan, setPlan] = useState(null), [done, setDone] = useState(0);
  const [busy, run] = useAction();
  const pick = async (e) => {
    const file = e.target.files[0]; e.target.value = ''; if (!file) return;
    setPlan(null); setRows(null);
    await run(async () => { const r = await readFile(file); setPlan(planImport(r, medicines, { zeroMissing: zero })); setRows(r); setName(file.name); });
  };
  const toggle = (v) => { setZero(v); if (rows) setPlan(planImport(rows, medicines, { zeroMissing: v })); };
  const save = async () => {
    // Plan again so entries made since the preview are not overwritten by an old copy
    const p = planImport(rows, medicines, { zeroMissing: zero }), list = [...p.add, ...p.update, ...p.zero];
    setDone(0);
    if (await run(() => api.saveImport(list, `${name}: ${p.add.length} added, ${p.update.length} updated, ${p.zero.length} set to zero`, setDone), 'Import saved. Publish to show it on the website.')) { setPlan(null); setRows(null); }
  };
  const total = plan ? plan.add.length + plan.update.length + plan.zero.length : 0;
  return (
    <>
      <h1>Import from Excel</h1>
      <p className="sub">Export the stock report from your billing software and upload it here. The file replaces the quantity of every medicine in it. Nothing is saved until you check the preview.</p>
      <div className="row"><label className="btn file">{busy ? 'Reading' : 'Choose file'}<input type="file" accept=".xlsx,.csv" onChange={pick} disabled={busy} /></label><button className="link" onClick={() => download('stock-template.csv', TEMPLATE)}>Download a sample file</button></div>
      <p className="sub">Needed columns: Medicine name, Batch, Expiry, Quantity, MRP. Common names such as Item Name, Exp and Closing Stock are understood.</p>
      {plan && (
        <section className="preview">
          <h2>{name}</h2>
          <dl className="counts"><div><dt>New medicines</dt><dd>{plan.add.length}</dd></div><div><dt>Changed</dt><dd>{plan.update.length}</dd></div><div><dt>No change</dt><dd>{plan.same}</dd></div><div><dt>Rows with a problem</dt><dd>{plan.errors.length}</dd></div></dl>
          <label className="check"><input type="checkbox" checked={zero} onChange={(e) => toggle(e.target.checked)} />This file is my full stock. Set medicines that are not in it to zero{zero ? ` (${plan.zero.length})` : ''}.</label>
          {zero && plan.errors.length > 0 && <p className="error">Rows with a problem are treated as not in the file. Correct them first, or those medicines may be set to zero.</p>}
          {plan.errors.length > 0 && <div className="scroll"><table><thead><tr><th>Row</th><th>Medicine</th><th>Problem</th></tr></thead><tbody>{plan.errors.slice(0, 100).map((e) => <tr key={e.row}><td>{e.row}</td><td>{e.name}</td><td>{e.message}</td></tr>)}</tbody></table></div>}
          <button className="btn" disabled={busy || !total} onClick={save}>{busy ? `Saving ${done} of ${total}` : total ? `Save ${total} ${total === 1 ? 'medicine' : 'medicines'}` : 'Nothing to save'}</button>
        </section>
      )}
    </>
  );
}
