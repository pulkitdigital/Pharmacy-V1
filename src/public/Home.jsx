import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { safeImage } from '../lib/content.js';
import { StockBar, StripGuide } from './infographics.jsx';
import { Licence, Photo, Visit, servicePairs } from './sections.jsx';
import { Freshness, NoList, NotFound, Rows, SearchForm, StockTable, search } from './stockParts.jsx';
import { servicePhoto, typePhoto } from './types.js';

const QUICK = 4, SHELF = 8;

export default function Home({ c, ready, stock, retry }) {
  const photos = (c.photos || []).filter(safeImage);
  return (
    <>
      <Hero c={c} ready={ready} stock={stock} retry={retry} />
      {!ready ? <p className="w waiting" role="status">Loading the shop details</p> : (
        <>
          <Shelf c={c} stock={stock} retry={retry} />
          <StripGuide />
          <Services c={c} photo={photos[0]} />
          <Licence c={c} />
          <Visit c={c} photo={photos[1]} />
        </>
      )}
    </>
  );
}

/** The shop itself, with the search on its counter. */
function Hero({ c, ready, stock, retry }) {
  const photo = safeImage(c.banner);
  return (
    <div className={ready && !photo ? 'hero alone' : 'hero'}>
      {photo && <Photo src={c.banner} alt={`The counter at ${c.name}`} sizes="100vw" />}
      <div className="w"><div className="desk">
        <h1 className={ready ? undefined : 'hold'}>{ready ? c.heroTitle || c.name : '\u00a0'}</h1>
        {c.heroText && <p className="lead">{c.heroText}</p>}
        <Find c={c} stock={stock} retry={retry} />
      </div></div>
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
      <SearchForm value={text} onChange={setText} onSubmit={() => go(text.trim() ? all : '/medicines')}><Freshness stock={stock} retry={retry} /></SearchForm>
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

/** The published stock as one bar, a photo for each type, then the first rows of the list. */
function Shelf({ c, stock, retry }) {
  const types = useMemo(() => {
    const n = {};
    for (const i of stock.items) if (i.k) { const t = (n[i.k] ||= { name: i.k, all: 0, here: 0 }); t.all++; if (i.s !== 'out') t.here++; }
    return Object.values(n).map((t) => ({ ...t, photo: typePhoto(t.name) })).filter((t) => t.photo).sort((a, b) => b.all - a.all).slice(0, 6);
  }, [stock]);
  const n = stock.items.length;
  return (
    <section id="list"><div className="w">
      <div className="heading"><h2>On our shelf</h2>{stock.state === 'ready' && <StockBar items={stock.items} />}</div>
      {types.length > 1 && <ul className="types">{types.map((t) => <li key={t.name}><Link to={`/medicines?category=${encodeURIComponent(t.name)}`}><img src={t.photo} alt="" loading="lazy" width="440" height="440" /><b>{t.name}</b><span>{t.here.toLocaleString('en-IN')} of {t.all.toLocaleString('en-IN')} in stock</span></Link></li>)}</ul>}
      {stock.state === 'ready' ? <StockTable items={stock.items.slice(0, SHELF)} c={c} hospital={stock.type === 'hospital'} /> : <NoList stock={stock} c={c} retry={retry} />}
      {n > 0 && <Link className="btn plain" to="/medicines">{n > SHELF ? `See all ${n.toLocaleString('en-IN')} medicines` : 'See the medicine list'}</Link>}
    </div></section>
  );
}

function Services({ c, photo }) {
  const list = servicePairs(c), bp = list.map(([name]) => servicePhoto(name)).find(Boolean);
  return (
    <section id="services"><div className="w services">
      <div>
        <h2>{list.length ? 'What else we do' : 'Have a prescription?'}</h2>
        {list.length > 0 && <dl>{list.map(([name, text], i) => <div key={i}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>}
        <p className="soft">Have a prescription? Send a photo before you come. We will tell you what is here and what has to be ordered.</p>
        <Link className="btn" to="/prescription">Send a prescription</Link>
      </div>
      {(photo || bp) && <div className={photo && bp ? 'duo' : ''}>{photo && <Photo src={photo} alt={`Inside ${c.name}`} lazy />}{bp && <img src={bp} alt="Blood pressure being checked with a monitor" loading="lazy" />}</div>}
    </div></section>
  );
}
