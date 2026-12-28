import { useCallback, useEffect, useState } from 'react';
import { MOVEMENTS } from '../lib/stock.js';
import { showDateTime } from '../lib/content.js';
import { Field, formData, useAction, useShop } from './ui.jsx';

export function History() {
  const { api, toast } = useShop();
  const [list, setList] = useState(null);
  useEffect(() => api.watchMovements(setList, (e) => toast(e.message, true)), [api, toast]);
  return <><h1>Stock history</h1><p className="sub">The latest 200 entries. Entries cannot be changed or deleted.</p>
    {!list ? <p>Loading</p> : !list.length ? <p className="none">No entries yet. Stock changes will appear here.</p> :
      <div className="box"><table className="cards"><thead><tr><th>When</th><th>Medicine</th><th>Entry</th><th>Batch and quantity</th><th>Supplier or note</th><th>By</th></tr></thead>
        <tbody>{list.map((x) => <tr key={x.id}><td data-l="When">{showDateTime(x.at)}</td><td data-main><b>{x.name}</b></td><td data-l="Entry">{x.type === 'import' ? 'Excel import' : MOVEMENTS[x.type]}</td><td data-l="Batch and quantity">{x.used.map((u) => `${u.batchNo}: ${x.type === 'adjust' && u.qty > 0 ? '+' : ''}${u.qty}`).join(', ')}</td><td data-l="Supplier or note">{[x.party, x.note].filter(Boolean).join(', ')}</td><td data-l="By">{x.by}</td></tr>)}</tbody></table></div>}</>;
}

export function Staff() {
  const { api, user, toast } = useShop();
  const [list, setList] = useState(null), [busy, run] = useAction();
  const load = useCallback(() => api.getStaff().then(setList, (e) => toast(e.message, true)), [api, toast]);
  useEffect(() => { load(); }, [load]);
  const add = async (e) => { const form = e.currentTarget, f = formData(e); if (await run(() => api.addStaff(f), 'Login created')) { form.reset(); load(); } };
  const change = async (u, patch, msg) => { if (await run(() => api.updateStaff(u.uid, patch), msg)) load(); };
  return <><h1>Staff logins</h1><p className="sub">Staff can manage and publish stock, and can see purchase rates. Only an owner can edit the website, delete medicines or manage logins.</p>
    {!list ? <p>Loading</p> : <div className="box"><table className="cards"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Access</th></tr></thead><tbody>{list.map((u) => <tr key={u.uid}><td data-main><b>{u.name}</b></td><td data-l="Email">{u.email}</td><td data-l="Role">{u.role === 'owner' ? 'Owner' : 'Staff'}</td><td data-l="Access">{u.uid === user.uid ? 'You' : <button className="btn line" disabled={busy} onClick={() => change(u, { active: !u.active }, u.active ? 'Access turned off' : 'Access turned on')}>{u.active ? 'Turn off access' : 'Turn on access'}</button>}</td></tr>)}</tbody></table></div>}
    <h2>Add a login</h2>
    <form className="grid narrow" onSubmit={add}><Field label="Name"><input name="name" required maxLength={60} /></Field><Field label="Email"><input name="email" type="email" required /></Field><Field label="First password" help="At least 6 characters. They can change it with Forgot password."><input name="password" type="password" minLength={6} required autoComplete="new-password" /></Field><Field label="Role"><select name="role"><option value="staff">Staff</option><option value="owner">Owner</option></select></Field><div className="wide"><button className="btn" disabled={busy}>{busy ? 'Creating' : 'Create login'}</button></div></form></>;
}
