import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';

export { ROUTES, NOT_FOUND, pageTitle } from './routes.jsx';
export const render = path =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
