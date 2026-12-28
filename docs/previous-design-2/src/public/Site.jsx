import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { LIVE, publicData } from '../data/config.js';
import { safeImage, safeUrl, telLink, waLink } from '../lib/content.js';
import Home from './Home.jsx';
import Icon from './Icon.jsx';
import Medicines from './Medicines.jsx';

// Loaded when opened, so the home page and medicine search stay fast on slow phones
const Pages = lazy(() => import('./Pages.jsx'));
const TITLES = { '/medicines': 'Medicine list', '/services': 'Services', '/prescription': 'Send a prescription', '/about': 'About', '/contact': 'Contact' };
const LOADING = { state: 'loading', items: [] };

export default function Site() {
  const [shop, setShop] = useState({ state: 'loading' });
  const [stock, setStock] = useState(LOADING);
  const { pathname, hash } = useLocation();
  // Shop details and the medicine list load separately, so one can show or fail without the other
  const loadShop = useCallback(() => {
    setShop({ state: 'loading' });
    publicData().then((d) => d.getContent()).then((c) => setShop(c?.name ? { state: 'ready', c } : { state: 'empty' }), () => setShop({ state: 'error' }));
  }, []);
  const loadStock = useCallback(() => {
    setStock(LOADING);
    publicData().then((d) => d.getPublicStock()).then((s) => setStock({ ...s, state: s.items.length ? 'ready' : 'empty' }), () => setStock({ state: 'error', items: [] }));
  }, []);
  useEffect(() => { loadShop(); loadStock(); }, [loadShop, loadStock]);

  const ready = shop.state === 'ready';
  const c = ready ? shop.c : { name: import.meta.env.VITE_SITE_NAME };
  useEffect(() => {
    if (!ready) return;
    const page = TITLES[pathname.replace(/\/$/, '')];
    document.title = page ? `${page} | ${c.name}` : [c.name, c.tagline].filter(Boolean).join(' | ');
  }, [ready, pathname, c.name, c.tagline]);
  useEffect(() => {
    if (!ready) return;
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }, [ready, pathname, hash]);

  // Search first, the rest of the page a moment later. Skipped when the address points at a section.
  const [opening, setOpening] = useState(!hash);
  const shown = shop.state !== 'loading' && stock.state !== 'loading';
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setOpening(false), 200);
    return () => clearTimeout(t);
  }, [shown]);

  const page = { c, ready, stock, retry: loadStock };
  return (
    <div className={opening ? 'site opening' : 'site'}>
      <a className="skip" href="#main">Skip to content</a>
      {ready && <Topline c={c} />}
      <Header c={c} state={shop.state} />
      <main id="main">
        {shop.state === 'error' ? (
          <div className="message w"><h1>The page could not load</h1><p>Check your internet and try again.</p><button className="btn" onClick={() => { loadShop(); loadStock(); }}>Try again</button></div>
        ) : shop.state === 'empty' ? (
          <div className="message w"><h1>This pharmacy website is being set up</h1><p>Please come back soon.</p></div>
        ) : (
          <Suspense fallback={<p className="w waiting" role="status">Loading</p>}><Routes>
            <Route path="/" element={<Home {...page} />} />
            <Route path="/medicines" element={<Medicines {...page} />} />
            <Route path="/services" element={<Pages name="Services" {...page} />} />
            <Route path="/prescription" element={<Pages name="Prescription" {...page} />} />
            <Route path="/about" element={<Pages name="About" {...page} />} />
            <Route path="/contact" element={<Pages name="Contact" {...page} />} />
            <Route path="*" element={<div className="message w"><h1>This page does not exist</h1><p>The address may have changed.</p><Link className="btn" to="/">Go to the home page</Link></div>} />
          </Routes></Suspense>
        )}
      </main>
      <Footer c={c} ready={ready} />
      {ready && <Bar c={c} />}
    </div>
  );
}

/** Hours, address and phone, above everything. */
function Topline({ c }) {
  if (!c.timings && !c.address && !c.phone) return null;
  return (
    <div className="topline"><div className="w">
      {c.timings && <span><Icon name="clock" />{c.timings}</span>}
      {c.address && <span className="where"><Icon name="pin" />{c.address}</span>}
      {c.phone && <a href={telLink(c.phone)}><Icon name="phone" />{c.phone}</a>}
    </div></div>
  );
}

function Name({ c, state }) {
  const logo = safeImage(c.logo);
  return (
    <Link to="/" className={c.name.length > 26 ? 'name long' : 'name'}>
      {logo ? <img src={logo} alt="" /> : <span className="mark"><Icon name="pharmacy" /></span>}
      <span>{c.name}{state === 'loading' ? <small>&nbsp;</small> : c.tagline && <small>{c.tagline}</small>}</span>
    </Link>
  );
}

function Header({ c, state }) {
  return (
    <header className="head">
      <div className="w">
        <Name c={c} state={state} />
        {(state === 'ready' || state === 'loading') && <>
          <nav aria-label="Main">
            <NavLink to="/medicines">Medicines</NavLink>
            <NavLink to="/services">Services</NavLink>
            <Link to="/#licence">Licence</Link>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
          <Link className="btn wide-only" to="/prescription">Send a prescription</Link>
        </>}
      </div>
    </header>
  );
}

/** Phones only: the three things people open a pharmacy website for, always within reach. */
function Bar({ c }) {
  const wa = waLink(c.whatsapp, `Hello ${c.name}`), map = c.mapUrl && safeUrl(c.mapUrl);
  return (
    <div className="bar">
      {c.phone && <a href={telLink(c.phone)}><Icon name="phone" />Call</a>}
      {wa ? <a href={wa} target="_blank" rel="noreferrer"><Icon name="chat" />WhatsApp</a> : map && <a href={map} target="_blank" rel="noreferrer"><Icon name="pin" />Directions</a>}
      <Link to="/prescription"><Icon name="paper" />Prescription</Link>
    </div>
  );
}

function Footer({ c, ready }) {
  const links = [['Instagram', c.instagram], ['Facebook', c.facebook]].map(([n, u]) => [n, u && safeUrl(u)]).filter(([, u]) => u);
  const licences = (c.licences || []).filter((l) => l.number);
  return (
    <footer>
      {ready && <div className="w cols">
        <div>
          <Name c={c} state="ready" />
          <p>This website shows stock and licence details. It does not sell medicines online.</p>
        </div>
        <div>
          <b>Website</b>
          <Link to="/medicines">Medicine list</Link>
          <Link to="/prescription">Send a prescription</Link>
          <Link to="/contact">Contact and questions</Link>
          {links.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>)}
        </div>
        <div>
          <b>Licence</b>
          {licences.map((l, i) => <p key={i}>{l.form && `Form ${l.form.replace(/^form\s*/i, '')}: `}{l.number}</p>)}
          {c.pharmacistName && <p>Pharmacist: {c.pharmacistName}</p>}
          {c.pharmacistReg && <p>Registration: {c.pharmacistReg}</p>}
        </div>
        <div>
          <b>Contact</b>
          {c.address && <p>{c.address}</p>}
          {c.phone && <a href={telLink(c.phone)}>{c.phone}</a>}
          {c.email && <a href={`mailto:${c.email}`}>{c.email}</a>}
        </div>
      </div>}
      <div className="w base">
        <p>{!LIVE && 'Shop details, licence numbers and prices shown here are samples.'}</p>
        {/* Full page load: the admin panel has its own stylesheet */}
        <a href="/admin">Staff login</a>
      </div>
    </footer>
  );
}
