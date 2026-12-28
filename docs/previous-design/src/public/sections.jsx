import { LIVE } from '../data/config.js';
import { safeImage, showDate, telLink, waLink } from '../lib/content.js';

// The sample photos are not ours: their licence asks for a credit, and nobody in them works here
const STAND_IN = {
  '/demo/counter.jpg': 'Stand-in photo by flowcomm, CC BY 2.0. These are not our staff.',
  '/demo/shelves.jpg': 'Stand-in photo by flowcomm, CC BY 2.0.',
  '/demo/inside.jpg': 'Stand-in photo by HerryLawford, CC BY 2.0.',
};
/** Cloudinary can send phones a smaller copy of the same photo. */
const small = (src) => (src.startsWith('https://res.cloudinary.com/') ? `${src.replace('/upload/', '/upload/w_800,q_auto/')} 800w, ${src} 1920w` : undefined);

export function Photo({ src, alt, className, lazy }) {
  return (
    <figure className={className}>
      <img src={safeImage(src)} srcSet={small(src)} sizes="100vw" alt={alt} loading={lazy ? 'lazy' : undefined} />
      {STAND_IN[src] && <figcaption>{STAND_IN[src]}</figcaption>}
    </figure>
  );
}

export function Facts({ c }) {
  const wa = waLink(c.whatsapp, `Hello ${c.name}`);
  if (!c.timings && !c.address && !c.phone && !wa) return null;
  return (
    <dl className="w facts">
      {c.timings && <div><dt>Open</dt><dd>{c.timings}</dd></div>}
      {c.address && <div className="wide"><dt>Address</dt><dd>{c.address}</dd></div>}
      {(c.phone || wa) && <div><dt>{c.phone ? 'Phone' : 'WhatsApp'}</dt><dd>{c.phone ? <a href={telLink(c.phone)}>{c.phone}</a> : <a href={wa} target="_blank" rel="noreferrer">{c.whatsapp}</a>}</dd></div>}
    </dl>
  );
}

export function Licence({ c }) {
  const photo = safeImage(c.pharmacistPhoto), licences = (c.licences || []).filter((l) => l.number);
  return (
    <section className="licence" id="licence"><div className="w">
      <div>
        <h2>Drug licence</h2>
        {!LIVE && <p>These are sample details, not a real licence.</p>}
        <dl>
          {licences.map((l, i) => <div key={i}><dt>{l.form ? `Form ${l.form.replace(/^form\s*/i, '')}` : 'Licence number'}</dt><dd>{l.number}{l.validTill && <span>Valid till {showDate(Date.parse(l.validTill))}</span>}</dd></div>)}
          {!licences.length && <div><dt>Licence number</dt><dd>Not added yet</dd></div>}
          {c.holderName && <div><dt>Licence holder</dt><dd>{c.holderName}{c.holderAddress && <span>{c.holderAddress}</span>}</dd></div>}
        </dl>
      </div>
      <div>
        <h2>Pharmacist</h2>
        <div className="person">
          {photo ? <img src={photo} alt={c.pharmacistName || 'Pharmacist'} loading="lazy" /> : <div className="slot">Photo not added yet</div>}
          <p><b>{c.pharmacistName || 'Name not added yet'}</b>{c.pharmacistReg && <><span>Registration number</span>{c.pharmacistReg}</>}</p>
        </div>
      </div>
    </div></section>
  );
}

/** Heading on the left, name and text pairs on the right. Used for services and questions. */
export function Pairs({ title, id, list }) {
  const rows = list.filter(([name]) => name);
  if (!rows.length) return null;
  return (
    <section id={id} className="pairs"><div className="w">
      <h2>{title}</h2>
      <dl>{rows.map(([name, text], i) => <div key={i}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    </div></section>
  );
}

export const servicePairs = (c) => (c.services || []).map((s) => [s.title, s.text]);
export const questionPairs = (c) => (c.faqs || []).filter((f) => f.a).map((f) => [f.q, f.a]);
export const paragraphs = (text) => (text || '').split(/\n+/).filter(Boolean);
