import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { alerts, daysSince, missingDetails, PUBLISH_EVERY_DAYS, sellableQty, showExpiry } from '../lib/stock.js';
import { showDateTime } from '../lib/content.js';
import { useShop } from './ui.jsx';

export default function Dashboard() {
  const { content, medicines, publishedAt, owner } = useShop();
  const a = useMemo(() => alerts(medicines), [medicines]), missing = missingDetails(content), age = daysSince(publishedAt);
  const late = age >= PUBLISH_EVERY_DAYS;
  const licence = (content.licences || []).filter((l) => l.validTill && (Date.parse(l.validTill) - Date.now()) / 864e5 < 60);
  return (
    <>
      <h1>Today</h1>
      <section className={`notice ${late ? 'bad' : 'good'}`}>
        <p><b>{!publishedAt ? 'The medicine list is not on the website yet.' : late ? `The website list is ${age} days old. It must be updated every week.` : 'The website list is up to date.'}</b>{publishedAt > 0 && <small>Last published {showDateTime(publishedAt)}</small>}</p>
        <Link className="btn" to="/admin/publish">{late ? 'Publish now' : 'Publish again'}</Link>
      </section>
      {missing.length > 0 && <section className="notice bad"><p><b>Details the FSDA order asks for are missing</b><small>{missing.join(', ')}</small></p>{owner && <Link className="btn" to="/admin/content">Add details</Link>}</section>}
      {licence.map((l, i) => <section key={i} className="notice bad"><p><b>Licence {l.number} {Date.parse(l.validTill) < Date.now() ? 'has expired' : 'expires soon'}</b><small>Valid till {l.validTill}</small></p></section>)}
      <div className="alert-grid">
        <List title="Expired, take off the shelf" empty="Nothing expired." rows={a.expired.map(({ m, b }) => [m.id, m.name, `Batch ${b.batchNo}, ${b.qty} left`, showExpiry(b.expiry)])} />
        <List title="Expiring within 90 days" empty="Nothing expiring soon." rows={a.expiring.map(({ m, b }) => [m.id, m.name, `Batch ${b.batchNo}, ${b.qty} left`, showExpiry(b.expiry)])} />
        <List title="Out of stock" empty="Nothing is out of stock." rows={a.out.map((m) => [m.id, m.name, m.company, '0'])} />
        <List title="Low stock" empty="Nothing is running low." rows={a.low.map((m) => [m.id, m.name, `Minimum ${m.minStock}`, `${sellableQty(m)} left`])} />
      </div>
    </>
  );
}
function List({ title, rows, empty }) {
  const [all, setAll] = useState(false), shown = Math.min(rows.length, all ? 50 : 6);
  return <section className="alert"><h2>{title} <span>{rows.length}</span></h2>{rows.length ? <ul>{rows.slice(0, shown).map(([id, name, sub, end], i) => <li key={i}><Link to={`/admin/medicines?open=${id}`}><span><b>{name}</b><small>{sub}</small></span><em>{end}</em></Link></li>)}</ul> : <p>{empty}</p>}{!all && rows.length > shown ? <button className="link" onClick={() => setAll(true)}>Show {rows.length > 50 ? 'the first 50' : `all ${rows.length}`}</button> : rows.length > shown && <p>And {rows.length - shown} more.</p>}</section>;
}
