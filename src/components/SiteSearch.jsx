import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { SEARCH_INDEX } from '../data/search.js';
import { Icon } from './Icon.jsx';

const search = text => {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  return words.length
    ? SEARCH_INDEX.filter(([title, , extra]) =>
        words.every(w => `${title} ${extra}`.toLowerCase().includes(w)),
      ).slice(0, 6)
    : [];
};

export default function SiteSearch() {
  const [text, setText] = useState(''),
    [open, setOpen] = useState(false);
  const form = useRef(null),
    navigate = useNavigate();
  const hits = search(text);

  useEffect(() => {
    const outside = e => {
      if (!form.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', outside);
    return () => document.removeEventListener('click', outside);
  }, []);

  const submit = e => {
    e.preventDefault();
    if (hits.length) {
      navigate(hits[0][1]);
      setOpen(false);
    } else setOpen(true);
  };

  return (
    <form
      id="find"
      role="search"
      ref={form}
      onSubmit={submit}
      onKeyDown={e => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <Icon name="search" />
      <input
        id="q"
        type="search"
        autoComplete="off"
        placeholder="Search this website"
        aria-label="Search this website"
        value={text}
        onChange={e => {
          setText(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
      />
      <ul id="hits" hidden={!open || !text.trim()}>
        {hits.map(([title, to]) => (
          <li key={to}>
            <Link to={to} onClick={() => setOpen(false)}>
              {title}
            </Link>
          </li>
        ))}
        {!hits.length && (
          <li>
            <p>Nothing found. Please call the store.</p>
          </li>
        )}
      </ul>
    </form>
  );
}
