import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { safeImage } from '../lib/content.js';
import Icon, { serviceIcon } from './Icon.jsx';
import { Licence, Photo, Visit, servicePairs } from './sections.jsx';
import { Cards, Freshness, NoList, NotFound, Rows, SearchForm, search } from './stockParts.jsx';

const QUICK = 4, SHELF = 8;

export default function Home({ c, ready, stock, retry }) {
  return (
    <>
      <Hero c={c} ready={ready} stock={stock} retry={retry} />
      {!ready ? <p className="w waiting" role="status">Loading the shop details</p> : (
        <>
          <Tiles c={c} />
          <Shelf c={c} stock={stock} retry={retry} />
          <Send c={c} />
          <Licence c={c} />
          <Visit c={c} />
        </>
      )}
    </>
  );
}

function Hero({ c, ready, stock, retry }) {
  const [tab, setTab] = useState('find');
  const portrait = !safeImage(c.banner) && safeImage(c.pharmacistPhoto);
  const tabs = [['find', 'Find a medicine'], ['send', 'Send a prescription']];
  const move = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tab === 'find' ? 'send' : 'find';
    setTab(next); document.getElementById(`tab-${next}`).focus();
  };
  return (
    <div className={ready && !safeImage(c.banner) && !portrait ? 'w hero alone' : 'w hero'}>
      <div className="lead">
        <div className="pill"><Freshness stock={stock} retry={retry} /></div>
        <h1 className={ready ? undefined : 'hold'}>{ready ? c.heroTitle || c.name : '\u00a0'}</h1>
        {c.heroText && <p>{c.heroText}</p>}
      </div>
      <div className="card desk">
        <div className="tabs" role="tablist" aria-label="What do you need?" onKeyDown={move}>
          {tabs.map(([k, name]) => <button key={k} type="button" role="tab" id={`tab-${k}`} aria-selected={tab === k} aria-controls={`panel-${k}`} tabIndex={tab === k ? 0 : -1} onClick={() => setTab(k)}>{name}</button>)}
        </div>
        {/* Both stay in the page, so nothing typed is lost when switching */}
        <div role="tabpanel" id="panel-find" aria-labelledby="tab-find" hidden={tab !== 'find'}><Find c={c} stock={stock} retry={retry} /></div>
        <div role="tabpanel" id="panel-send" aria-labelledby="tab-send" hidden={tab !== 'send'}><Start /></div>
      </div>
      {ready && safeImage(c.banner) && <Photo src={c.banner} alt={`The counter at ${c.name}`} className="card shop"><b>{c.name}</b>{c.address && !c.banner.startsWith('/demo/') && <span>{c.address}</span>}</Photo>}
      {ready && portrait && <Photo src={c.pharmacistPhoto} alt={c.pharmacistName || 'Pharmacist'} className="card shop"><b>{c.pharmacistName}</b><span>Pharmacist{c.pharmacistReg && `, ${c.pharmacistReg}`}</span></Photo>}
    </div>
  );
}

function Find({ c, stock, retry }) {
  const [text, setText] = useState('');
  const go = useNavigate();
  const typed = text.trim().length > 1;
  const found = useMemo(() => (typed ? search(stock.items, text) : []), [stock, text, typed]);
  const all = `/medicines?q=${encodeURIComponent(text.trim())}`;
  return (
    <>
      <SearchForm value={text} onChange={setText} onSubmit={() => go(text.trim() ? all : '/medicines')} />
      <p className="sr" role="status">{typed && stock.state === 'ready' ? `${found.length} found` : ''}</p>
      {typed && (
        <div className="found">
          {stock.state !== 'ready' ? <NoList stock={stock} c={c} retry={retry} /> : found.length ? (
            <>
              <Rows items={found.slice(0, QUICK)} c={c} />
              {found.length > QUICK && <Link className="more" to={all}>See all {found.length} results</Link>}
            </>
          ) : <NotFound c={c} text={text} />}
        </div>
      )}
    </>
  );
}

/** The first step of a prescription. The rest is on its own page. */
function Start() {
  const go = useNavigate();
  return (
    <form onSubmit={(e) => { e.preventDefault(); go('/prescription', { state: { medicines: new FormData(e.currentTarget).get('medicines') } }); }}>
      <label htmlFor="rx">Medicines on the prescription</label>
      <div className="field"><input id="rx" name="medicines" placeholder="Leave empty if you have a photo" autoComplete="off" maxLength={200} /><button className="btn">Continue</button></div>
    </form>
  );
}

/** The medicine list first, then whatever services the owner has written. */
function Tiles({ c }) {
  const list = [['Medicine list', 'See what is in stock, with the price.', '/medicines', 'pill'], ...servicePairs(c).slice(0, 3).map(([name, text]) => [name, text, '/services', serviceIcon(name)])];
  return (
    <section id="services"><ul className="w tiles">
      {list.map(([name, text, to, icon], i) => (
        <li key={i}><Link className="card" to={to}><span className="tile-icon"><Icon name={icon} /></span><Icon name="arrow" /><div><h2>{name}</h2><p>{text}</p></div></Link></li>
      ))}
    </ul></section>
  );
}

function Shelf({ c, stock, retry }) {
  const [type, setType] = useState('');
  // The four most common types become buttons. The full list has all of them.
  const types = useMemo(() => {
    const n = {};
    for (const i of stock.items) if (i.k) n[i.k] = (n[i.k] || 0) + 1;
    return Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 4);
  }, [stock]);
  const items = (type ? stock.items.filter((i) => i.k === type) : stock.items).slice(0, SHELF), n = stock.items.length;
  return (
    <section id="list"><div className="w">
      <div className="heading">
        <div><h2>On our shelf</h2><p>Prices are the printed MRP. Ask us if you need another strength.</p></div>
        {types.length > 1 && <div className="chips" role="group" aria-label="Type of medicine">{['', ...types].map((k) => <button key={k} type="button" aria-pressed={type === k} onClick={() => setType(k)}>{k || 'All'}</button>)}</div>}
      </div>
      {stock.state === 'ready' ? <Cards items={items} c={c} /> : <div className="card"><NoList stock={stock} c={c} retry={retry} /></div>}
      {n > 0 && <Link className="btn plain" to={type ? `/medicines?category=${encodeURIComponent(type)}` : '/medicines'}>{type ? 'See this type in the full list' : `See ${n > SHELF ? `all ${n.toLocaleString('en-IN')} medicines` : 'the medicine list'}`}</Link>}
    </div></section>
  );
}

function Send({ c }) {
  const photo = (c.photos || []).find(safeImage);
  return (
    <section id="send"><div className="w"><div className={photo ? 'banner card soft-card' : 'card soft-card'}>
      {photo && <Photo src={photo} alt={`Inside ${c.name}`} lazy />}
      <div className="prose">
        <h2>Have a prescription? Send it before you come</h2>
        <p>We check the shelf and tell you what is in stock and what has to be ordered. Bring the original when you collect.</p>
        <Link className="btn" to="/prescription"><Icon name="paper" />Send a prescription</Link>
      </div>
    </div></div></section>
  );
}
