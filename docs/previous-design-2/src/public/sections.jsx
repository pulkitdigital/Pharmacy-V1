import { LIVE } from '../data/config.js';
import { safeImage, safeUrl, showDate, telLink, waLink } from '../lib/content.js';
import Icon from './Icon.jsx';

// The sample photos are not ours: their licence asks for a credit, and nobody in them works here
const STAND_IN = {
  '/demo/counter.jpg': 'Stand-in photo by flowcomm, CC BY 2.0. These are not our staff.',
  '/demo/shelves.jpg': 'Stand-in photo by flowcomm, CC BY 2.0.',
  '/demo/inside.jpg': 'Stand-in photo by HerryLawford, CC BY 2.0.',
};
/** Cloudinary can send phones a smaller copy of the same photo. */
const small = (src) => (src.startsWith('https://res.cloudinary.com/') ? `${src.replace('/upload/', '/upload/w_800,q_auto/')} 800w, ${src} 1920w` : undefined);

export const credit = (src) => STAND_IN[src];

export function Photo({ src, alt, className, lazy, children }) {
  return (
    <figure className={className}>
      <img src={safeImage(src)} srcSet={small(src)} sizes="(min-width: 1000px) 50vw, 100vw" alt={alt} loading={lazy ? 'lazy' : undefined} />
      {(children || credit(src)) && <figcaption>{children}{credit(src) && <span>{credit(src)}</span>}</figcaption>}
    </figure>
  );
}

/** One line per row in the admin panel. "Every day, 8 am to 10 pm" becomes a day and a time. */
const hours = (text) => (text || '').split(/\n|;/).map((t) => t.trim()).filter(Boolean).map((t) => t.match(/^([^\d]+?)[,:]?\s+(\d.*)$/)?.slice(1) || [t, '']);

export function Visit({ c }) {
  const wa = waLink(c.whatsapp, `Hello ${c.name}`), map = c.mapUrl && safeUrl(c.mapUrl), open = hours(c.timings);
  return (
    <section id="visit"><div className="w pair">
      {open.length > 0 && <div className="card">
        <h2>Opening hours</h2>
        <dl className="lines">{open.map(([day, time], i) => <div key={i}><dt>{day}</dt>{time && <dd>{time}</dd>}</div>)}</dl>
        <p className="soft">Call before you travel if you need one particular medicine.</p>
      </div>}
      <div className="card">
        <h2>Visit {c.name}</h2>
        {c.address && <address>{c.address}</address>}
        {c.email && <p><a href={`mailto:${c.email}`}>{c.email}</a></p>}
        <div className="go">
          {map && <a className="btn" href={map} target="_blank" rel="noreferrer"><Icon name="pin" />Get directions</a>}
          {c.phone && <a className="btn plain" href={telLink(c.phone)}><Icon name="phone" />Call {c.phone}</a>}
          {wa && <a className="btn plain" href={wa} target="_blank" rel="noreferrer"><Icon name="chat" />WhatsApp</a>}
        </div>
      </div>
    </div></section>
  );
}

export function Licence({ c }) {
  const photo = safeImage(c.pharmacistPhoto), licences = (c.licences || []).filter((l) => l.number);
  return (
    <section id="licence"><div className="w pair licence">
      <div className="card">
        <h2>Drug licence</h2>
        {!LIVE && <p className="soft">These are sample details, not a real licence.</p>}
        <dl className="lines">
          {licences.map((l, i) => <div key={i}><dt>{l.form ? `Form ${l.form.replace(/^form\s*/i, '')}` : 'Licence number'}</dt><dd>{l.number}{l.validTill && <span>Valid till {showDate(Date.parse(l.validTill))}</span>}</dd></div>)}
          {!licences.length && <div><dt>Licence number</dt><dd>Not added yet</dd></div>}
          {c.holderName && <div><dt>Licence holder</dt><dd>{c.holderName}{c.holderAddress && <span>{c.holderAddress}</span>}</dd></div>}
        </dl>
      </div>
      <div className="card">
        <h2>Our pharmacist</h2>
        <div className="person">
          {photo ? <img src={photo} alt={c.pharmacistName || 'Pharmacist'} loading="lazy" /> : <div className="slot">Photo not added yet</div>}
          <p><b>{c.pharmacistName || 'Name not added yet'}</b>{c.pharmacistReg && <><span>Registration number</span>{c.pharmacistReg}</>}</p>
        </div>
      </div>
    </div></section>
  );
}

/** Questions and answers in one card. */
export function Questions({ list }) {
  if (!list.length) return null;
  return (
    <section id="questions"><div className="w"><div className="card">
      <h2>Common questions</h2>
      <dl className="qa">{list.map(([q, a], i) => <div key={i}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
    </div></div></section>
  );
}

export const servicePairs = (c) => (c.services || []).filter((s) => s.title).map((s) => [s.title, s.text]);
export const questionPairs = (c) => (c.faqs || []).filter((f) => f.q && f.a).map((f) => [f.q, f.a]);
export const paragraphs = (text) => (text || '').split(/\n+/).filter(Boolean);
