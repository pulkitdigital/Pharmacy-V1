import { useState } from 'react';
import { Link } from 'react-router-dom';
import { safeImage, safeUrl, telLink, waLink } from '../lib/content.js';
import { Facts, Licence, Pairs, Photo, paragraphs, questionPairs, servicePairs } from './sections.jsx';

function Title({ title, children }) {
  return <div className="board"><div className="w title"><h1>{title}</h1>{children && <p>{children}</p>}</div></div>;
}
const Waiting = () => <p className="w waiting" role="status">Loading the shop details</p>;

function Services({ c, ready }) {
  if (!ready) return <><Title title="Services" /><Waiting /></>;
  return (
    <>
      <Title title="Services">Ask at the counter, call us, or send your prescription first.</Title>
      <Pairs title="What we do" list={servicePairs(c)} />
      <section className="pairs after"><div className="w">
        <h2>How a prescription works</h2>
        <ol>
          <li><b>Send it or bring it.</b> A clear photo with the doctor's name and the date is enough to check stock.</li>
          <li><b>We check the shelf.</b> We tell you what is in stock and what has to be ordered.</li>
          <li><b>Show the original.</b> Medicines marked "Prescription needed" are given only after we see a valid prescription.</li>
        </ol>
        <Link className="btn" to="/prescription">Send a prescription</Link>
      </div></section>
    </>
  );
}

function About({ c, ready }) {
  if (!ready) return <><Title title="About the shop" /><Waiting /></>;
  const [first, ...rest] = (c.photos || []).filter(safeImage), text = paragraphs(c.about);
  return (
    <>
      <Title title={`About ${c.name}`} />
      {(first || text.length > 0) && (
        <section className="about page"><div className="w">
          <div className={first ? 'beside' : 'plain'}>
            {first && <Photo src={first} alt={`${c.name}, photo 1`} />}
            <div className="prose">{c.aboutTitle && <h2>{c.aboutTitle}</h2>}{text.map((p, i) => <p key={i}>{p}</p>)}</div>
          </div>
          {rest.length > 0 && <div className="photos">{rest.map((p, i) => <Photo key={i} src={p} alt={`${c.name}, photo ${i + 2}`} lazy />)}</div>}
        </div></section>
      )}
      <Licence c={c} />
    </>
  );
}

function Contact({ c, ready }) {
  if (!ready) return <><Title title="Contact" /><Waiting /></>;
  const wa = waLink(c.whatsapp, `Hello ${c.name}`), map = c.mapUrl && safeUrl(c.mapUrl);
  return (
    <>
      <Title title="Contact" />
      <section className="contact"><div className="w">
        <div>
          <h2>{c.name}</h2>
          {c.address && <address>{c.address}</address>}
          {c.timings && <p>{c.timings}</p>}
          {c.email && <p><a href={`mailto:${c.email}`}>{c.email}</a></p>}
        </div>
        <div className="go">
          {c.phone && <a className="btn" href={telLink(c.phone)}>Call {c.phone}</a>}
          {wa && <a className="btn line-btn" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>}
          {map && <a className="btn line-btn" href={map} target="_blank" rel="noreferrer">Get directions</a>}
        </div>
      </div></section>
      <Pairs title="Common questions" id="questions" list={questionPairs(c)} />
    </>
  );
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
        <div className="tips">
          <h2>Before you send</h2>
          <ul>
            <li>Take the photo in daylight, with the whole page in view.</li>
            <li>The doctor's name, the date and the patient's name should be readable.</li>
            <li>Bring the original when you collect. We cannot give prescription medicines without it.</li>
            <li>In an emergency, go to the nearest hospital. Do not wait for a reply.</li>
          </ul>
        </div>
      </div></section>
      <Facts c={c} />
    </>
  );
}

const PAGES = { Services, Prescription, About, Contact };
export default function Pages({ name, ...page }) {
  const Page = PAGES[name];
  return <Page {...page} />;
}
