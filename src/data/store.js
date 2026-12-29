export const STORE_NAME = 'Roz Medical Store';

// Store details. They appear on every page.
// SAMPLE = true shows a small "Sample details" note. Put in your real details, then set it to false.
export const SAMPLE = true;

export const DETAILS = {
  address: 'Shop 4, Main Market Road, Lucknow, Uttar Pradesh 226000',
  area: 'Main Market Road, Lucknow',
  landmark: 'Opposite the city bus stop',
  phone: '+91 00000 00000',
  whatsapp: '+91 00000 00000',
  email: 'hello@example.com',
  licence: 'UP-20-000000 and UP-21-000000', // from Form 20 and Form 21
  pharmacist: 'R. Verma, B.Pharm', // as on the registration certificate
  registration: 'UPPC-00000', // UP Pharmacy Council number
  parking: 'Two-wheelers in front, cars in the market parking',
  quiet: '2 pm to 5 pm on weekdays',
  holidays: 'Short hours on Holi and Diwali',
  languages: 'Hindi, English, Urdu',
  access: 'One low step, ask us for help',
  story:
    'We opened as a single counter on Main Market Road, for families who had to travel across town for their medicines. The store has grown since then. The habit of explaining every strip has stayed.',
};

export const TEAM = [
  {
    name: 'R. Verma',
    role: 'Registered pharmacist',
    note: 'Checks every prescription and answers dose questions.',
  },
  { name: 'S. Khan', role: 'Counter assistant', note: 'Helps with devices, first aid and personal care.' },
  { name: 'A. Singh', role: 'Stock and billing', note: 'Tracks batches, expiry dates and special orders.' },
];

// Shown under "Ways to pay" on the home page.
export const PAYMENTS = ['Cash', 'UPI', 'RuPay', 'Visa', 'Mastercard'];

// Shown on the contact page.
export const HOLIDAYS = [
  ['Republic Day', '9 am to 2 pm'],
  ['Holi', '5 pm to 10 pm'],
  ['Eid', '9 am to 2 pm'],
  ['Independence Day', '9 am to 2 pm'],
  ['Diwali', '9 am to 5 pm'],
];

// Sunday first, 24-hour time. Use null for a closed day.
export const HOURS = [
  ['09:00', '14:00'], // Sunday
  ['08:00', '22:00'], // Monday
  ['08:00', '22:00'], // Tuesday
  ['08:00', '22:00'], // Wednesday
  ['08:00', '22:00'], // Thursday
  ['08:00', '22:00'], // Friday
  ['08:00', '22:00'], // Saturday
];
