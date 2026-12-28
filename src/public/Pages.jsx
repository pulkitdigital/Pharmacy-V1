import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LIVE } from '../data/config.js';
import { safeImage, telLink, waLink } from '../lib/content.js';
import { PRODUCT, SHOP } from './credits.js';
import { PrescriptionGuide, Route, StorageGuide, StripGuide } from './infographics.jsx';
import { Licence, Photo, Questions, Visit, paragraphs, questionPairs, servicePairs } from './sections.jsx';
import { servicePhoto } from './types.js';

function Title({ title, children }) {
  return <div className="w title"><h1>{title}</h1>{children && <p>{children}</p>}</div>;
}
const Waiting = () => <p className="w waiting" role="status">Loading the shop details</p>;

function Services({ c, ready }) {
  if (!ready) return <><Title title="Services" /><Waiting /></>;
  const list = servicePairs(c), bp = list.map(([name]) => servicePhoto(name)).find(Boolean), photo = (c.photos || []).find(safeImage);
  return (
    <>
      <Title title="Services">Ask at the counter, call us, or send your prescription first.</Title>
      {list.length > 0 && <section><div className="w services">
        <dl>{list.map(([name, text], i) => <div key={i}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        {bp ? <img src={bp} alt="Blood pressure being checked with a monitor" /> : photo && <Photo src={photo} alt={`Inside ${c.name}`} />}
      </div></section>}
      <section className="band"><div className="w"><div className="heading"><h2>From prescription to medicine</h2><Link className="btn" to="/prescription">Send a prescription</Link></div><Route /></div></section>
      <StorageGuide />
      <StripGuide />
    </>
  );
}

function About({ c, ready }) {
  if (!ready) return <><Title title="About the shop" /><Waiting /></>;
  const photos = [...new Set([...(c.photos || []), c.banner])].filter(safeImage), text = paragraphs(c.about);
  return (
    <>
      <Title title={`About ${c.name}`} />
      {photos.length > 0 && <section><div className={`w collage n${Math.min(photos.length, 3)}`}>{photos.slice(0, 6).map((p, i) => <Photo key={p} src={p} alt={`${c.name}, photo ${i + 1}`} lazy={i > 1} />)}</div></section>}
      {text.length > 0 && <section><div className="w prose">{c.aboutTitle && <h2>{c.aboutTitle}</h2>}<div>{text.map((p, i) => <p key={i}>{p}</p>)}</div></div></section>}
      <Licence c={c} />
    </>
  );
}

function Contact({ c, ready }) {
  if (!ready) return <><Title title="Contact" /><Waiting /></>;
  return <><Title title="Contact">Call, visit, or ask before you come.</Title><Visit c={c} photo={(c.photos || []).filter(safeImage)[1] || c.banner} /><Questions list={questionPairs(c)} /></>;
}

/** Writes the message for the visitor. It leaves through their own WhatsApp or email, so nothing is stored here. */
function Prescription({ c, ready }) {
  const [way, setWay] = useState('collect');
  if (!ready) return <><Title title="Send a prescription" /><Waiting /></>;
  const app = waLink(c.whatsapp, '') ? 'WhatsApp' : c.email ? 'email' : '';
  const send = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const text = [
      `Hello ${c.name},`, `My name is ${f.name.trim()}.`, f.phone.trim() && `Phone: ${f.phone.trim()}`,
      f.medicines.trim() && `Medicines needed:\n${f.medicines.trim()}`,
      way === 'collect' ? 'I will collect from the shop.' : `Please tell me if you can deliver to: ${f.address.trim()}`,
      'I am attaching a photo of my prescription.',
    ].filter(Boolean).join('\n\n');
    if (app === 'WhatsApp') window.open(waLink(c.whatsapp, text), '_blank', 'noopener');
    else window.location.href = `mailto:${c.email}?subject=${encodeURIComponent('Prescription')}&body=${encodeURIComponent(text)}`;
  };
  return (
    <>
      <Title title="Send a prescription">We reply with what is in stock and what has to be ordered.</Title>
      <section><div className="w request">
        {app ? (
          <form onSubmit={send}>
            <label>Your name<input name="name" required maxLength={60} autoComplete="name" /></label>
            <label>Phone number<input name="phone" type="tel" required maxLength={20} autoComplete="tel" /></label>
            <label>Medicines you need<textarea name="medicines" rows={4} maxLength={600} placeholder="Name, strength and how many. Leave empty if the photo shows it all." /></label>
            <fieldset>
              <legend>How will you get them?</legend>
              <label className="check"><input type="radio" name="way" checked={way === 'collect'} onChange={() => setWay('collect')} />I will collect from the shop</label>
              <label className="check"><input type="radio" name="way" checked={way === 'deliver'} onChange={() => setWay('deliver')} />Ask about delivery</label>
            </fieldset>
            {way === 'deliver' && <label>Delivery address<textarea name="address" rows={2} required maxLength={200} autoComplete="street-address" /></label>}
            <button className="btn">Continue in {app}</button>
            <p className="small">Your {app} opens with this message written. Attach the photo of your prescription there, then send it. This website does not save anything you type here.</p>
          </form>
        ) : <div className="nothing"><b>Bring the prescription to the shop</b><p>{c.phone ? 'Or call us and read it out. We will check the shelf.' : 'We will check the shelf while you wait.'}</p>{c.phone && <a className="btn" href={telLink(c.phone)}>Call {c.phone}</a>}</div>}
        <PrescriptionGuide />
      </div></section>
      <section className="band"><div className="w"><div className="heading"><h2>What happens next</h2><p>In an emergency, go to the nearest hospital. Do not wait for a reply.</p></div><Route /></div></section>
    </>
  );
}

function Credits() {
  const list = [...(LIVE ? [] : Object.entries(SHOP)), ...Object.entries(PRODUCT)];
  return (
    <>
      <Title title="Photo credits">{LIVE ? 'Product photos on this website come from these photographers.' : 'These photos are samples. The pharmacy replaces the shop photos with its own.'} Some are cropped.</Title>
      <section><ul className="w credits">{list.map(([src, [what, who, licence, link]]) => <li key={src}><img src={src} alt="" loading="lazy" /><p><b>{what}</b>Photo by {who}, {licence}<a href={link} target="_blank" rel="noreferrer">See the original</a></p></li>)}</ul></section>
    </>
  );
}

const PAGES = { Services, Prescription, About, Contact, Credits };
export default function Pages({ name, ...page }) {
  const Page = PAGES[name];
  return <Page {...page} />;
}
