import { rupees, showDate, telLink, waLink } from '../lib/content.js';
import { searchPublic } from '../lib/stock.js';

const LABEL = { ok: 'In stock', low: 'Low stock', out: 'Out of stock' };
const price = (n) => rupees(n).replace(/\.00$/, '');

/** Same matches as searchPublic. Medicines with a word that starts with the typed text come first. */
export function search(items, text) {
  const first = text.trim().toLowerCase().split(/\s+/)[0];
  const rank = (i) => (` ${i.n} ${i.g}`.toLowerCase().includes(` ${first}`) ? 0 : 1);
  return [...searchPublic(items, text)].sort((a, b) => rank(a) - rank(b));
}

/** WhatsApp if there is a number, otherwise a call, otherwise nothing. */
export function Ask({ c, about, className }) {
  const wa = waLink(c.whatsapp, `Hello, do you have ${about}?`);
  if (wa) return <a className={className} href={wa} target="_blank" rel="noreferrer">{className ? 'Ask on WhatsApp' : 'Ask us'}</a>;
  return c.phone ? <a className={className} href={telLink(c.phone)}>{className ? `Call ${c.phone}` : 'Call to ask'}</a> : null;
}

export function SearchForm({ box, value, onChange, onSubmit, children }) {
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <label htmlFor="q">Medicine or salt name</label>
      <div className="field"><input id="q" ref={box} type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="For example, paracetamol" autoComplete="off" maxLength={80} /><button className="btn">Search</button></div>
      {children}
    </form>
  );
}

const State = ({ i, c }) => <><em>{LABEL[i.s]}</em>{i.s === 'out' ? <Ask c={c} about={i.n} /> : c.showQty && <span>{i.q} left</span>}</>;

/** Short rows for the home page and quick results. */
export function Rows({ items, c, className = '' }) {
  return (
    <ul className={`rows ${className}`}>
      {items.map((i, n) => (
        <li key={n} className={`med ${i.s}`}>
          <div className="what"><b>{i.n}</b><span>{[i.g, i.p, i.c].filter(Boolean).join(', ')}</span>{i.rx === 1 && <span className="rx">Prescription needed</span>}</div>
          <div className="mrp">
            {i.mrp != null && <span>MRP {price(i.mrp)}</span>}
            {i.ptr != null && <span>PTR {price(i.ptr)}</span>}
            {i.ptc != null && <span>PTC {price(i.ptc)}</span>}
          </div>
          <div className="state"><State i={i} c={c} /></div>
        </li>
      ))}
    </ul>
  );
}

/** Medicine cards for the home page. */
export function Cards({ items, c }) {
  return (
    <ul className="cards">
      {items.map((i, n) => (
        <li key={n} className={`card med ${i.s}`}>
          <div className="what">{i.k && <span className="kind">{i.k}</span>}<b>{i.n}</b><span>{[i.g, i.p].filter(Boolean).join(', ')}</span>{i.rx === 1 && <span className="rx">Prescription needed</span>}</div>
          <div className="foot">
            <div className="mrp">{i.mrp != null && <span>MRP {price(i.mrp)}</span>}{i.ptc != null && <span>PTC {price(i.ptc)}</span>}</div>
            <div className="state"><State i={i} c={c} /></div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The full list: columns on a computer, the same short rows on a phone. Roles keep it a table when the CSS changes its shape. */
export function StockTable({ items, c, hospital }) {
  const maker = items.some((i) => i.c);
  const prices = hospital ? ['mrp', 'ptr', 'ptc'] : ['mrp'];
  return (
    <table className="stock" role="table">
      <thead><tr><th>Medicine</th>{maker && <th>Manufacturer</th>}<th>Pack</th>{prices.map((k) => <th key={k} className="num">{k.toUpperCase()}</th>)}<th className="num">Stock</th></tr></thead>
      <tbody>
        {items.map((i, n) => (
          <tr key={n} role="row" className={i.s}>
            <td role="cell" className="what"><b>{i.n}</b>{i.g && <span className="salt">{i.g}</span>}<span className="all">{[i.g, i.p, i.c].filter(Boolean).join(', ')}</span>{i.rx === 1 && <span className="rx">Prescription needed</span>}</td>
            {maker && <td role="cell" className="by">{i.c}</td>}
            <td role="cell" className="pack">{i.p}</td>
            {prices.map((k) => <td key={k} role="cell" className="num price" data-label={k.toUpperCase()}>{i[k] != null && price(i[k])}</td>)}
            <td role="cell" className="state"><State i={i} c={c} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function NotFound({ c, text }) {
  return <div className="nothing"><b>"{text.trim()}" is not on our list</b><p>Check the spelling, try the salt name, or ask us.</p><Ask c={c} about={text.trim()} className="btn" /></div>;
}

/** One line about the list itself: loading, failed, not published, or how fresh it is. */
export function Freshness({ stock, retry }) {
  if (stock.state === 'loading') return <p className="fresh">Loading the medicine list</p>;
  if (stock.state === 'error') return <p className="fresh">The medicine list could not load. <button type="button" className="link" onClick={retry}>Try again</button></p>;
  if (stock.state === 'empty') return <p className="fresh">The medicine list has not been published yet.</p>;
  return <p className="fresh">{stock.items.length.toLocaleString('en-IN')} {stock.items.length === 1 ? 'medicine' : 'medicines'} listed. Updated {showDate(stock.publishedAt)}.</p>;
}

/** Shown in place of the rows while there is no list. */
export function NoList({ stock, c, retry }) {
  if (stock.state === 'loading') return <div className="ghost" role="status"><span className="sr">Loading the medicine list</span>{[0, 1, 2, 3].map((n) => <div key={n}><i /><i /></div>)}</div>;
  const failed = stock.state === 'error';
  return (
    <div className="nothing">
      <b>{failed ? 'The medicine list could not load' : 'The medicine list has not been published yet'}</b>
      <p>{failed ? 'Check your internet and try again.' : 'Ask us and we will check the shelf for you.'}</p>
      {failed ? <button type="button" className="btn" onClick={retry}>Try again</button> : <Ask c={c} about="a medicine" className="btn" />}
    </div>
  );
}
