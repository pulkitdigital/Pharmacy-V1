import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { STORE_NAME } from '../data/store.js';
import { ROUTES } from '../routes.jsx';
import { Icon } from './Icon.jsx';
import SiteSearch from './SiteSearch.jsx';
import { Detail, OpenStatus } from './Store.jsx';

function TopStrip() {
  return (
    <div className="util">
      <p>
        <Icon name="shield" />
        Licensed Chemists and Druggists
      </p>
      <p>
        <Link to="/contact">
          <Icon name="pin" />
          <span>
            <Detail name="area" />
          </span>
        </Link>
        <span className="u-open">
          <Icon name="clock" />
          <OpenStatus />
        </span>
        <span>
          <Icon name="phone" />
          <Detail name="phone" />
        </span>
      </p>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeAfterLink = e => {
    if (e.target.closest('a')) setOpen(false);
  };
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <TopStrip />
      <header>
        <Link className="logo" to="/">
          <img src="/icon.svg" alt="" width="38" height="38" />
          <span>
            {STORE_NAME}
            <small>Chemists and Druggists</small>
          </span>
        </Link>
        <button
          className="menu"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'cross' : 'menu'} />
        </button>
        <div id="nav" className={open ? 'show' : undefined} onClick={closeAfterLink}>
          <SiteSearch />
          <nav aria-label="Main">
            {ROUTES.map(r => (
              <NavLink key={r.path} to={r.path} end={r.path === '/'} className={r.phoneMenuOnly ? 'mob' : ''}>
                {r.label}
              </NavLink>
            ))}
          </nav>
          <Link className="btn go" to="/contact">
            Visit us
          </Link>
        </div>
      </header>
    </>
  );
}
