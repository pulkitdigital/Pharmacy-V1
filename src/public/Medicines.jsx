import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { telLink } from '../lib/content.js';
import { Freshness, NoList, NotFound, SearchForm, StockTable, search } from './stockParts.jsx';

const PAGE = 60, FIRST = 12; // One screenful is drawn first, so slow phones show it sooner
const count = (n) => `${n.toLocaleString('en-IN')} ${n === 1 ? 'medicine' : 'medicines'}`;

export default function Medicines({ c, stock, opening, retry }) {
  // Search and filters live in the page address, so a filtered list can be shared
  const [params, setParams] = useSearchParams();
  const [show, setShow] = useState(PAGE);
  const box = useRef();
  const set = (k, v) => { const p = new URLSearchParams(params); v ? p.set(k, v) : p.delete(k); setParams(p, { replace: true }); setShow(PAGE); };
  const text = params.get('q') || '', only = params.get('available') === '1';
  const types = useMemo(() => [...new Set(stock.items.map((i) => i.k).filter(Boolean))].sort(), [stock]);
  const type = types.includes(params.get('category')) ? params.get('category') : '';

  const found = useMemo(() => search(stock.items, text), [stock, text]);
  const list = useMemo(() => found.filter((i) => (!type || i.k === type) && (!only || i.s !== 'out')), [found, type, only]);
  const clearFilters = () => { setParams(text ? { q: text } : {}, { replace: true }); setShow(PAGE); };
  const hospital = stock.type === 'hospital', ready = stock.state === 'ready', shown = Math.min(show, list.length);

  return (
    <>
      <div className="w intro">
        <div>
          <h1>Medicine list</h1>
          {ready && <p>Stock changes through the day. {c.phone ? <>Call <a href={telLink(c.phone)}>{c.phone}</a> before you travel.</> : 'Ask us before you travel.'}</p>}
        </div>
        <SearchForm box={box} value={text} onChange={(v) => set('q', v)} onSubmit={() => box.current.blur()}>{(ready || stock.state === 'loading') && <Freshness stock={stock} />}</SearchForm>
      </div>
      <div className="w medicines">
        {!ready ? <NoList stock={stock} c={c} retry={retry} /> : !found.length ? <NotFound c={c} text={text} /> : (
          <>
            <div className="filters">
              <p role="status">{shown < list.length ? `Showing ${shown} of ${count(list.length)}` : count(list.length)}</p>
              {types.length > 1 && <label><span>Type</span><select value={type} onChange={(e) => set('category', e.target.value)}><option value="">All types</option>{types.map((k) => <option key={k}>{k}</option>)}</select></label>}
              <label className="check"><input type="checkbox" checked={only} onChange={(e) => set('available', e.target.checked ? '1' : '')} />Hide out of stock</label>
            </div>
            {hospital && <p className="rates">PTR is the price this pharmacy paid. PTC is the price you pay. Rates are for the batch being sold now.</p>}
            {list.length ? <StockTable items={list.slice(0, opening ? FIRST : show)} c={c} hospital={hospital} /> : (
              <div className="nothing"><b>Nothing matches these filters</b><p>{count(found.length)} {text.trim() ? `for "${text.trim()}"` : 'on our list'} without them.</p><button type="button" className="btn" onClick={clearFilters}>Clear the filters</button></div>
            )}
            {list.length > 10 && (
              <div className="end">
                {shown < list.length && <button type="button" className="btn" onClick={() => setShow(show + PAGE)}>Show {Math.min(PAGE, list.length - shown)} more</button>}
                <button type="button" className="btn line-btn" onClick={() => box.current.focus()}>Search again</button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
