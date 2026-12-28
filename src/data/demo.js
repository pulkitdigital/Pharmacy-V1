import { EMPTY } from '../lib/content.js';
import { totalQty } from '../lib/stock.js';

export const demoContent = {
  ...EMPTY,
  name: 'Sehat Medical Store', tagline: 'Civil Lines, Prayagraj', banner: '/demo/shop.jpg', photos: ['/demo/inside.jpg', '/demo/evening.jpg', '/demo/dispensing.jpg', '/demo/shelves.jpg'],
  heroTitle: 'Check the medicine before you leave home',
  heroText: 'Type a brand or salt name. You will see what is on our shelf, with the date the list was last updated.',
  phone: '00000 00000', whatsapp: '', email: 'hello@example.com', address: 'Civil Lines, Prayagraj, Uttar Pradesh 211001',
  timings: 'Every day, 8 am to 10 pm', mapUrl: 'https://maps.google.com/?q=Civil+Lines+Prayagraj',
  licences: [{ form: '20B', number: 'DEMO-20B-000000', validTill: '2029-03-31' }, { form: '21B', number: 'DEMO-21B-000000', validTill: '2029-03-31' }],
  holderName: 'Demo Licence Holder', holderAddress: 'Civil Lines, Prayagraj, Uttar Pradesh', pharmacistName: 'Demo Pharmacist', pharmacistReg: 'DEMO-REG-0000',
  aboutTitle: 'Bring the old strip if you have it',
  about: 'Medicine names are easy to mix up. Bring the prescription or the empty strip and we will match the salt and the strength before we hand anything over.\n\nCheck the list on this website before you leave home. If something is out of stock, call us and we will tell you when it can arrive.\n\nपर्ची या पुरानी स्ट्रिप साथ लाएँ। हम साल्ट और पावर मिलाकर ही दवा देंगे।',
  services: [{ title: 'Home delivery', text: 'Send your prescription first and we will tell you the delivery time.' }, { title: 'Order on request', text: 'If a medicine is out of stock, ask us when it can arrive.' }, { title: 'BP and sugar check', text: 'Walk in any time during opening hours.' }],
  faqs: [{ q: 'How often is the medicine list updated?', a: 'At least once a week. The date is shown above the list.' }, { q: 'Do I need a prescription?', a: 'Medicines marked "Prescription needed" are given only against a valid prescription.' }],
  siteUrl: '',
};

const month = (n) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };
// name, salt, pack, category, schedule, rack, minimum, [months to expiry, qty, rate, price, mrp]...
const rows = [
  ['Paracetamol 650', 'Paracetamol 650 mg', '15 tablets', 'Tablet', '', 'A1', 20, [14, 120, 18, 26, 30], [2, 18, 17, 26, 30]],
  ['Cetirizine 10', 'Cetirizine 10 mg', '10 tablets', 'Tablet', '', 'A2', 15, [20, 64, 9, 16, 18]],
  ['Amoxicillin 500', 'Amoxicillin 500 mg', '10 capsules', 'Capsule', 'H', 'B1', 12, [9, 8, 52, 74, 80]],
  ['Azithromycin 500', 'Azithromycin 500 mg', '3 tablets', 'Tablet', 'H', 'B2', 10, [16, 35, 58, 82, 90]],
  ['Metformin 500 SR', 'Metformin 500 mg', '15 tablets', 'Tablet', 'H', 'C1', 20, [11, 90, 21, 32, 36]],
  ['Telmisartan 40', 'Telmisartan 40 mg', '15 tablets', 'Tablet', 'H', 'C2', 15, [18, 72, 44, 66, 72]],
  ['Pantoprazole 40', 'Pantoprazole 40 mg', '15 tablets', 'Tablet', 'H', 'C3', 15, [1, 22, 48, 78, 85], [15, 40, 50, 78, 85]],
  ['ORS Orange', 'Oral rehydration salts', '21 g sachet', 'Sachet', '', 'D1', 30, [22, 200, 14, 20, 22]],
  ['Cough Syrup DX', 'Dextromethorphan', '100 ml bottle', 'Syrup', 'H', 'D2', 8, [7, 0, 62, 95, 105]],
  ['Vitamin D3 60K', 'Cholecalciferol 60,000 IU', '4 capsules', 'Capsule', '', 'D3', 10, [12, 26, 70, 118, 130]],
  ['Povidone Iodine 5%', 'Povidone iodine 5% w/w', '20 g tube', 'Ointment', '', 'E1', 8, [-1, 6, 38, 56, 62], [10, 14, 40, 58, 64]],
  ['Insulin Glargine', 'Insulin glargine 100 IU/ml', '3 ml cartridge', 'Injection', 'H', 'Fridge', 4, [6, 9, 410, 560, 610]],
];
export const demoMedicines = () => rows.map(([name, generic, pack, category, schedule, rack, minStock, ...bs], i) => {
  const batches = bs.map(([m, qty, rate, price, mrp], j) => ({ id: `d${i}-${j}`, batchNo: `DM${100 + i * 7 + j}`, expiry: month(m), qty, rate, price, mrp }));
  return { id: `demo-${i}`, name, generic, company: '', pack, category, schedule, rack, minStock, batches, qty: totalQty(batches) };
});
