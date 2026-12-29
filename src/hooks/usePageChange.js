import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import { NOT_FOUND, ROUTES, pageTitle } from '../routes.jsx';

/* Title, description and scroll position when the page changes */
export function usePageChange() {
  const location = useLocation(),
    how = useNavigationType();
  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const route = ROUTES.find(r => r.path === path) ?? NOT_FOUND;
    document.title = pageTitle(route);
    document.querySelector('meta[name=description]').content = route.description;
  }, [location.pathname]);
  const lastPath = useRef(null);
  useEffect(() => {
    // Glide within a page, jump straight there on a new one
    const behavior = lastPath.current === location.pathname ? 'smooth' : 'instant';
    lastPath.current = location.pathname;
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior });
    else if (how !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.key, location.pathname, location.hash, how]);
}
