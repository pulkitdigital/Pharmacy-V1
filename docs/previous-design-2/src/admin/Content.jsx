import { useEffect, useState } from 'react';
import { GROUPS, safeImage, safeUrl } from '../lib/content.js';
import { uploadImage } from '../lib/upload.js';
import { Field, useAction, useShop } from './ui.jsx';

export default function Content() {
  const { api, content } = useShop();
  const [c, setC] = useState(content), [dirty, setDirty] = useState(false), [busy, run] = useAction();
  useEffect(() => { if (!dirty) setC(content); }, [content, dirty]);
  useEffect(() => { if (!dirty) return; const f = (e) => e.preventDefault(); addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f); }, [dirty]);
  const set = (k, v) => { setC((o) => ({ ...o, [k]: v })); setDirty(true); };
  const save = (e) => {
    e.preventDefault();
    run(async () => {
      for (const [k, l] of [['siteUrl', 'Website address'], ['mapUrl', 'Google Maps link'], ['instagram', 'Instagram link'], ['facebook', 'Facebook link']]) if (c[k] && !safeUrl(c[k])) throw new Error(`${l} is not a valid web address.`);
      await api.saveContent(c); setDirty(false);
    }, 'Website content saved');
  };
  return (
    <form onSubmit={save} className="content-form">
      <h1>Website content</h1>
      <p className="sub">Change words and photos here. The design stays the same. Empty sections are hidden from the website.</p>
      <nav className="jump" aria-label="Sections">{GROUPS.map((g, i) => <a key={g.title} href={`#part-${i}`}>{g.title}</a>)}</nav>
      {GROUPS.map((g, i) => <fieldset key={g.title} id={`part-${i}`}><legend>{g.title}</legend>{g.note && <p className="sub">{g.note}</p>}<div className="grid">{g.fields.map((f) => <Input key={f.key} f={f} v={c[f.key]} set={(v) => set(f.key, v)} />)}</div></fieldset>)}
      <div className="save-bar"><button className="btn" disabled={busy || !dirty}>{busy ? 'Saving' : 'Save content'}</button><span>{dirty ? 'You have unsaved changes' : 'All changes saved'}</span></div>
    </form>
  );
}
function Input({ f, v, set }) {
  const text = { value: v || '', maxLength: f.max, onChange: (e) => set(e.target.value) };
  const label = f.label + (f.required ? ' (required by FSDA)' : ''), count = f.max && (v || '').length > f.max * 0.8 ? `${(v || '').length} of ${f.max} letters. ` : '';
  if (f.type === 'image') return <Photo label={label} help={f.help} v={v} set={set} />;
  if (f.type === 'images') return <div className="wide"><span className="lab">{label} (up to {f.limit})</span><div className="thumbs">{(v || []).map((p, i) => <Photo key={i} label={`Photo ${i + 1}`} v={p} set={(x) => set(x ? v.map((o, j) => (j === i ? x : o)) : v.filter((_, j) => j !== i))} />)}{(v || []).length < f.limit && <Photo key="new" label="Add photo" v="" set={(x) => x && set([...(v || []), x])} />}</div></div>;
  if (f.type === 'list') return <div className="wide"><span className="lab">{label}</span>{(v || []).map((it, i) => <div className="item grid" key={i}>{f.item.map((s) => <Input key={s.key} f={s} v={it[s.key]} set={(x) => set(v.map((o, j) => (j === i ? { ...o, [s.key]: x } : o)))} />)}<button type="button" className="link danger" onClick={() => set(v.filter((_, j) => j !== i))}>Remove</button></div>)}{(v || []).length < f.limit && <button type="button" className="btn line" onClick={() => set([...(v || []), Object.fromEntries(f.item.map((s) => [s.key, '']))])}>{f.add}</button>}</div>;
  if (f.type === 'check') return <label className="check wide"><input type="checkbox" checked={!!v} onChange={(e) => set(e.target.checked)} /><span>{label}<small>{f.help}</small></span></label>;
  return <Field label={label} help={count + (f.help || '')} wide={f.type === 'area'}>
    {f.type === 'area' ? <textarea rows={f.max > 300 ? 6 : 3} {...text} /> : f.type === 'select' ? <select value={v} onChange={(e) => set(e.target.value)}>{f.options.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select> : <input type={f.type || 'text'} {...text} />}
  </Field>;
}
function Photo({ label, help, v, set }) {
  const [busy, run] = useAction();
  const pick = async (e) => { const file = e.target.files[0]; e.target.value = ''; if (file) await run(async () => set(await uploadImage(file))); };
  return <div className="photo"><span className="lab">{label}</span>{safeImage(v) && <img src={safeImage(v)} alt="" />}<div className="row"><label className="btn line file">{busy ? 'Uploading' : v ? 'Change' : 'Choose photo'}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} disabled={busy} aria-label={label} /></label>{v && <button type="button" className="link danger" onClick={() => set('')}>Remove</button>}</div>{help && <small>{help}</small>}</div>;
}
