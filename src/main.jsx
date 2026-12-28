import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles.css';
import Site from './public/Site.jsx';
const Admin = lazy(() => import('./admin/Admin.jsx'));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* The medicine search lives in the page address. With transitions on, slow phones drop letters while typing. */}
    <BrowserRouter useTransitions={false}>
      <Suspense fallback={<p className="site message">Loading</p>}>
        <Routes>
          <Route path="/admin/*" element={<Admin />} />
          <Route path="*" element={<Site />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
);
