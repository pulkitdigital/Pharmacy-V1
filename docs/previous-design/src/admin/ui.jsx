import { createContext, useContext, useEffect, useRef, useState } from 'react';
export const Shop = createContext(null);
export const useShop = () => useContext(Shop);

/** Runs a save, disables the button meanwhile, and shows the result. */
export function useAction() {
  const { toast } = useShop();
  const [busy, setBusy] = useState(false);
  const run = async (fn, done) => {
    setBusy(true);
    try { await fn(); if (done) toast(done); return true; }
    catch (e) { toast(e.message, true); return false; }
    finally { setBusy(false); }
  };
  return [busy, run];
}
export function Dialog({ title, onClose, children }) {
  const ref = useRef();
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close(); }, []);
  return <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onClose(); }} aria-label={title}><div className="dlg-head"><h2>{title}</h2><button type="button" className="link" onClick={onClose}>Close</button></div>{children}</dialog>;
}
export function Field({ label, help, children, wide }) {
  return <label className={`field ${wide ? 'wide' : ''}`}><span>{label}</span>{children}{help && <small>{help}</small>}</label>;
}
export const formData = (e) => { e.preventDefault(); return Object.fromEntries(new FormData(e.currentTarget)); };
export function download(name, text, type = 'text/csv') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: `${type};charset=utf-8` }));
  a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
