import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import './styles/main.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
const here = window.location.pathname.replace(/\/+$/, '') || '/';

// Built pages already contain their HTML. Reuse it when it belongs to this address.
if (root.dataset.page === here) hydrateRoot(root, app);
else createRoot(root).render(app);
