import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { safeImage } from '../lib/content.js';
import { Facts, Licence, Pairs, Photo, paragraphs, servicePairs } from './sections.jsx';
import { Freshness, NoList, NotFound, Rows, SearchForm, search } from './stockParts.jsx';

const QUICK = 5, SHELF = 8;

export default function Home({ c, ready, stock, retry }) {
  return (
    <>
      <Search c={c} ready={ready} stock={stock} retry={retry} />
      {!ready ? <p className="w waiting" role="status">Loading the shop details</p> : (
        <>
          {safeImage(c.banner) && <Photo src={c.banner} alt={`The counter at ${c.name}`} className="shop" />}
          <Facts c={c} />
          <Shelf c={c} stock={stock} retry={retry} />
          <section className="board send"><div className="w">
            <div><h2>Have a prescription?</h2><p>Send it before you come. We check the shelf and tell you what is ready.</p></div>
            <Link className="btn" to="/prescription">Send a prescription</Link>
          </div></section>
          <Pairs title="What we do" id="services" list={servicePairs(c)} />
          <Story c={c} />
          <Licence c={c} />
        </>
      )}
    </>
  );
}

function Search({ c, ready, stock, retry }) {
  const [text, setText] = useState('');
  const go = useNavigate();
  const typed = text.trim().length > 1;
  const found = useMemo(() => (typed ? search(stock.items, text) : []), [stock, text, typed]);
  const all = `/medicines?q=${encodeURIComponent(text.trim())}`;
  return (
    <>
      <div className="board"><div className="w ask">
        <div className="lead">
          <h1 className={ready ? undefined : 'hold'}>{ready ? c.heroTitle || c.name : '\u00a0'}</h1>
          {c.heroText && <p>{c.heroText}</p>}
        </div>
        <SearchForm value={text} onChange={setText} onSubmit={() => go(text.trim() ? all : '/medicines')}><Freshness stock={stock} retry={retry} /></SearchForm>
      </div></div>
      <p className="sr" role="status">{typed && stock.state === 'ready' ? `${found.length} found` : ''}</p>
      {typed && (
        <div className="found"><div className="w">
          {stock.state !== 'ready' ? <NoList stock={stock} c={c} retry={retry} /> : found.length ? (
            <>
              <Rows items={found.slice(0, QUICK)} c={c} />
              {found.length > QUICK && <Link className="more" to={all}>See all {found.length} results</Link>}
            </>
          ) : <NotFound c={c} text={text} />}
        </div></div>
      )}
    </>
  );
}

function Shelf({ c, stock, retry }) {
  const n = stock.items.length;
  return (
    <section id="list"><div className="w">
      <div className="head"><h2>On our shelf</h2>{n > 0 && <Link to="/medicines">See {n > SHELF ? `all ${n.toLocaleString('en-IN')} medicines` : 'the medicine list'}</Link>}</div>
      {stock.state === 'ready' ? <Rows items={stock.items.slice(0, SHELF)} c={c} className="two" /> : <div className="line"><NoList stock={stock} c={c} retry={retry} /></div>}
    </div></section>
  );
}

/** The start of the About page: one photo, the title and the first paragraph. */
function Story({ c }) {
  const photo = (c.photos || []).find(safeImage), [first] = paragraphs(c.about);
  if (!first) return null;
  return (
    <section className="about" id="about"><div className="w">
      <div className={photo ? 'beside' : 'plain'}>
        {photo && <Photo src={photo} alt={`Inside ${c.name}`} lazy />}
        <div className="prose"><h2>{c.aboutTitle || `About ${c.name}`}</h2><p>{first}</p><Link className="go-link" to="/about">About the shop</Link></div>
      </div>
    </div></section>
  );
}
