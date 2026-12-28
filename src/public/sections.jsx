import { LIVE } from '../data/config.js';
import { safeImage, safeUrl, showDate, telLink, waLink } from '../lib/content.js';
import Icon from './Icon.jsx';
import { note } from './credits.js';
import { DayBar } from './infographics.jsx';

/** Cloudinary can send phones a smaller copy of the same photo. */
const small = (src) => (src.startsWith('https://res.cloudinary.com/') ? `${src.replace('/upload/', '/upload/w_800,q_auto/')} 800w, ${src} 1920w` : src === '/demo/shop.jpg' ? '/demo/shop-m.jpg 900w, /demo/shop.jpg 1920w' : undefined);

export function Photo({ src, alt, className, lazy, sizes = '(min-width: 1000px) 50vw, 100vw', children }) {
  return (
    <figure className={className}>
      <img src={safeImage(src)} srcSet={small(src)} sizes={sizes} alt={alt} loading={lazy ? 'lazy' : undefined} />
      {(children || note(src)) && <figcaption>{children}{note(src) && <span>{note(src)}</span>}</figcaption>}
    </figure>
  );
}

/** One line per row in the admin panel. "Every day, 8 am to 10 pm" becomes a day and a time. */
const hours = (text) => (text || '').split(/\n|;/).map((t) => t.trim()).filter(Boolean).map((t) => t.match(/^([^\d]+?)[,:]?\s+(\d.*)$/)?.slice(1) || [t, '']);

export function Visit({ c, photo }) {
  const wa = waLink(c.whatsapp, `Hello ${c.name}`), map = c.mapUrl && safeUrl(c.mapUrl), open = hours(c.timings);
  return (
    <section id="visit"><div className={photo ? 'w visit' : 'w visit alone'}>
      {photo && <Photo src={photo} alt={`${c.name} from the outside`} lazy />}
      <div>
        <h2>Come to the shop</h2>
        {c.address && <address>{c.address}</address>}
        {open.length > 0 && <dl className="lines">{open.map(([day, time], i) => <div key={i}><dt>{day}</dt>{time && <dd>{time}</dd>}</div>)}</dl>}
        <DayBar timings={c.timings} />
        <div className="go">
          {map && <a className="btn" href={map} target="_blank" rel="noreferrer"><Icon name="pin" />Get directions</a>}
          {c.phone && <a className="btn plain" href={telLink(c.phone)}><Icon name="phone" />Call {c.phone}</a>}
          {wa && <a className="btn plain" href={wa} target="_blank" rel="noreferrer"><Icon name="chat" />WhatsApp</a>}
        </div>
        {c.email && <p className="mail"><a href={`mailto:${c.email}`}>{c.email}</a></p>}
      </div>
    </div></section>
  );
}

export function Licence({ c }) {
  const photo = safeImage(c.pharmacistPhoto), licences = (c.licences || []).filter((l) => l.number);
  return (
    <section id="licence" className="licence"><div className="w">
      <div>
        <h2>Drug licence</h2>
        {!LIVE && <p className="soft">These are sample details, not a real licence.</p>}
        <dl className="lines">
          {licences.map((l, i) => <div key={i}><dt>{l.form ? `Form ${l.form.replace(/^form\s*/i, '')}` : 'Licence number'}</dt><dd>{l.number}{l.validTill && <span>Valid till {showDate(Date.parse(l.validTill))}</span>}</dd></div>)}
          {!licences.length && <div><dt>Licence number</dt><dd>Not added yet</dd></div>}
          {c.holderName && <div><dt>Licence holder</dt><dd>{c.holderName}{c.holderAddress && <span>{c.holderAddress}</span>}</dd></div>}
        </dl>
      </div>
      <div>
        <h2>Our pharmacist</h2>
        <div className="person">
          {photo ? <img src={photo} alt={c.pharmacistName || 'Pharmacist'} loading="lazy" /> : <div className="slot">Photo not added yet</div>}
          <p><b>{c.pharmacistName || 'Name not added yet'}</b>{c.pharmacistReg && <><span>Registration number</span>{c.pharmacistReg}</>}</p>
        </div>
      </div>
    </div></section>
  );
}

export function Questions({ list }) {
  if (!list.length) return null;
  return (
    <section id="questions"><div className="w">
      <h2>Common questions</h2>
      <dl className="qa">{list.map(([q, a], i) => <div key={i}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
    </div></section>
  );
}

export const servicePairs = (c) => (c.services || []).filter((s) => s.title).map((s) => [s.title, s.text]);
export const questionPairs = (c) => (c.faqs || []).filter((f) => f.q && f.a).map((f) => [f.q, f.a]);
export const paragraphs = (text) => (text || '').split(/\n+/).filter(Boolean);
