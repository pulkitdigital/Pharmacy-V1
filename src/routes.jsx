import { STORE_NAME } from './data/store.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Medicines from './pages/Medicines.jsx';
import Prescription from './pages/Prescription.jsx';
import Licence from './pages/Licence.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

/* One list for the router, the menu, the footer and the page titles */
export const ROUTES = [
  {
    path: '/',
    label: 'Home',
    Page: Home,
    phoneMenuOnly: true,
    description:
      'Neighbourhood medical store. Prescription medicines given under a registered pharmacist, plus everyday health essentials.',
  },
  {
    path: '/about',
    label: 'About',
    Page: About,
    description: 'How our medical store works, who you will meet and what you can expect at the counter.',
  },
  {
    path: '/services',
    label: 'Services',
    Page: Services,
    description:
      'Prescription medicines, pharmacist guidance, home health devices, first aid and personal care.',
  },
  {
    path: '/medicines',
    label: 'Medicine guide',
    Page: Medicines,
    description:
      'How to read a medicine strip, what the Rx mark means, when to take medicines and how to store them.',
  },
  {
    path: '/prescription',
    label: 'Prescriptions',
    Page: Prescription,
    description: 'What a valid prescription must show, and what a chemist can and cannot do with it.',
  },
  {
    path: '/licence',
    label: 'Licence',
    longLabel: 'Licence and rules',
    Page: Licence,
    description:
      'Our licence details, and the drug rules every medical store in Uttar Pradesh has to follow.',
  },
  {
    path: '/contact',
    label: 'Contact',
    longLabel: 'Contact and hours',
    Page: Contact,
    phoneMenuOnly: true,
    description: 'Address, phone number, opening hours, holidays and common questions.',
  },
];
export const NOT_FOUND = {
  path: '/404',
  label: 'Page not found',
  Page: NotFound,
  description: 'This page does not exist.',
};

export const pageTitle = route =>
  route.path === '/'
    ? `${STORE_NAME}, Chemists and Druggists`
    : `${route.path === '/licence' ? route.longLabel : route.label} | ${STORE_NAME}`;
