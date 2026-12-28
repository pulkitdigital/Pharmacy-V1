import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { adminData, LIVE, LOCAL_ADMIN } from '../data/config.js';
import { EMPTY } from '../lib/content.js';
import { Shop, formData } from './ui.jsx';
import Dashboard from './Dashboard.jsx';
import Medicines from './Medicines.jsx';
import './admin.css';

// The two screens used all day load first. The rest load in the background, so opening them does not wait.
function later(load, name = 'default') {
  let Screen;
  const get = () => load().then((m) => { Screen = m[name]; });
  function Later() {
    const [state, setState] = useState('Loading');
    useEffect(() => { if (!Screen) get().then(() => setState(''), () => setState('This page could not load. Check your internet and refresh.')); }, []);
    return Screen ? <Screen /> : <p>{state}</p>;
  }
  Later.get = get;
  return Later;
}
const Import = later(() => import('./Import.jsx')), Publish = later(() => import('./Publish.jsx')), Content = later(() => import('./Content.jsx'));
const History = later(() => import('./People.jsx'), 'History'), Staff = later(() => import('./People.jsx'), 'Staff');

export default function Admin() {
  const [api, setApi] = useState(null);
  const [user, setUser] = useState(undefined);
  const [error, setError] = useState('');
  useEffect(() => {
    document.title = 'Pharmacy admin';
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.append(m);
    let stop, gone = false;
    adminData().then((d) => { if (gone) return; setApi(d); stop = d.onUser((u, why) => { setUser(u); setError(why || ''); }); }, () => setError('The admin panel could not load. Check your internet and refresh.'));
    return () => { gone = true; stop?.(); m.remove(); };
  }, []);
  if (!api || user === undefined) return <p className="loading">{error || 'Loading'}</p>;
  return user ? <Panel api={api} user={user} /> : <Login api={api} why={error} />;
}

function Login({ api, why }) {
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState('');
  const submit = async (e) => {
    const f = formData(e); setBusy(true); setMsg('');
    try { await api.signIn(f.email, f.password); } catch (x) { setMsg(x.message); }
    setBusy(false);
  };
  const reset = async () => {
    if (!email) return setMsg('Type your email first, then choose Forgot password.');
    try { await api.resetPassword(email); setMsg('If this email has a login, a reset link is on its way.'); } catch (x) { setMsg(x.message); }
  };
  return (
    <main className="login"><form onSubmit={submit}>
      <h1>Pharmacy admin</h1>
      {!LIVE && !LOCAL_ADMIN && <p className="hint">Demo mode. Use owner@demo.in or staff@demo.in with password demo123. Data stays in this browser.</p>}
      <label className="field"><span>Email</span><input name="email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label className="field"><span>Password</span><input name="password" type="password" required autoComplete="current-password" /></label>
      {(msg || why) && <p className="error" role="alert">{msg || why}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Signing in' : 'Sign in'}</button>
      <button type="button" className="link" onClick={reset}>Forgot password</button>
      <a className="link" href="/">Back to the website</a>
    </form></main>
  );
}

function Panel({ api, user }) {
  const [content, setContent] = useState(undefined);
  const [medicines, setMedicines] = useState(null);
  const [publishedAt, setPublished] = useState(0);
  const [note, setNote] = useState(null);
  const [open, setOpen] = useState(false);
  const timer = useRef(), box = useRef();
  // Reopening the popover lifts the message above any open dialog
  useEffect(() => { const b = box.current; if (!b?.showPopover) return; if (b.matches(':popover-open')) b.hidePopover(); if (note) b.showPopover(); }, [note]);
  const { pathname } = useLocation();
  const toast = useCallback((text, bad) => { clearTimeout(timer.current); setNote({ text, bad }); timer.current = setTimeout(() => setNote(null), bad ? 8000 : 4000); }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const fail = (e) => toast(e.message, true);
    const stops = [api.watchContent(setContent, fail), api.watchMedicines(setMedicines, fail), api.watchPublished(setPublished, fail)];
    return () => stops.forEach((s) => s());
  }, [api, toast]);
  const owner = user.role === 'owner';
  useEffect(() => { const t = setTimeout(() => [Import, Publish, Content, History, Staff].forEach((s) => s.get().catch(() => {})), 500); return () => clearTimeout(t); }, []);
  const shop = useMemo(() => ({ api, user, owner, toast, content: { ...EMPTY, ...content }, medicines: medicines || [], publishedAt }), [api, user, owner, toast, content, medicines, publishedAt]);
  const ready = content !== undefined && medicines;
  return (
    <Shop.Provider value={shop}>
      <div className="admin">
        <aside className={open ? 'open' : ''}>
          <div className="side-head"><strong className="name">{shop.content.name || 'New pharmacy'}</strong><button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button></div>
          <nav aria-label="Admin">
            <NavLink end to="/admin">Today</NavLink>
            <NavLink to="/admin/medicines">Medicines and stock</NavLink>
            <NavLink to="/admin/import">Import from Excel</NavLink>
            <NavLink to="/admin/publish">Publish and QR code</NavLink>
            <NavLink to="/admin/history">Stock history</NavLink>
            {owner && <NavLink to="/admin/content">Website content</NavLink>}
            {owner && <NavLink to="/admin/staff">Staff logins</NavLink>}
          </nav>
          <div className="side-foot"><small>{user.name || user.email}<br />{owner ? 'Owner' : 'Staff'}{!LIVE && ', this browser only'}</small><a className="link" href="/" target="_blank">Open website</a><button className="link" onClick={api.signOut}>Sign out</button></div>
        </aside>
        <main>
          {!ready ? <p>Loading</p> : (
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="medicines" element={<Medicines />} />
              <Route path="import" element={<Import />} />
              <Route path="publish" element={<Publish />} />
              <Route path="history" element={<History />} />
              {owner && <Route path="content" element={<Content />} />}
              {owner && <Route path="staff" element={<Staff />} />}
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          )}
        </main>
        <div className="toast-box" role="status" popover="manual" ref={box}>{note && <p className={note.bad ? 'toast bad' : 'toast'}>{note.text}</p>}</div>
      </div>
    </Shop.Provider>
  );
}
