import { Route, Routes } from 'react-router';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import { usePageChange } from './hooks/usePageChange.js';
import { NOT_FOUND, ROUTES } from './routes.jsx';

export default function App() {
  usePageChange();
  return (
    <>
      <Header />
      <main id="main">
        <Routes>
          {ROUTES.map(({ path, Page }) => (
            <Route key={path} path={path} element={<Page />} />
          ))}
          <Route path="*" element={<NOT_FOUND.Page />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
