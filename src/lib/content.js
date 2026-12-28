// The editor form and the website both read this list. Design is fixed; only these fields change.
// type: text | area | image | images | list | select | check
export const EMPTY = {
  type: 'retail', name: '', tagline: '', logo: '', banner: '', heroTitle: '', heroText: '',
  phone: '', whatsapp: '', email: '', address: '', mapUrl: '', timings: '',
  licences: [], holderName: '', holderAddress: '', pharmacistName: '', pharmacistReg: '', pharmacistPhoto: '',
  aboutTitle: '', about: '', photos: [], services: [], faqs: [], instagram: '', facebook: '',
  siteUrl: '', showQty: true,
};

export const GROUPS = [
  { title: 'Pharmacy', fields: [
    { key: 'type', label: 'Type of pharmacy', type: 'select', options: [['retail', 'Medical store'], ['hospital', 'Hospital pharmacy']],
      help: 'Hospital pharmacy also publishes PTR (your purchase rate) and PTC (selling price) for every medicine.' },
    { key: 'name', label: 'Pharmacy name', max: 50, required: true },
    { key: 'tagline', label: 'Tagline', max: 60 },
    { key: 'logo', label: 'Logo', type: 'image', help: 'Any shape works. PNG with a clear background looks best.' },
  ] },
  { title: 'Licence and pharmacist', note: 'The FSDA order asks for all of these.', fields: [
    { key: 'licences', label: 'Drug licences', type: 'list', limit: 4, required: true, add: 'Add licence',
      item: [{ key: 'form', label: 'Form (20B, 21B)', max: 12 }, { key: 'number', label: 'Licence number', max: 40 }, { key: 'validTill', label: 'Valid till', type: 'date' }] },
    { key: 'holderName', label: 'Licence holder name', max: 60, required: true },
    { key: 'holderAddress', label: 'Licence holder address', type: 'area', max: 200, required: true },
    { key: 'pharmacistName', label: 'Pharmacist name', max: 60, required: true },
    { key: 'pharmacistReg', label: 'Pharmacist registration number', max: 40, required: true },
    { key: 'pharmacistPhoto', label: 'Pharmacist photo', type: 'image', required: true },
  ] },
  { title: 'Top of the website', fields: [
    { key: 'heroTitle', label: 'Heading', max: 70 },
    { key: 'heroText', label: 'Text under the heading', type: 'area', max: 160 },
    { key: 'banner', label: 'Banner photo', type: 'image', help: 'A wide photo of the shop, at least 1600 px across.' },
  ] },
  { title: 'About', fields: [
    { key: 'aboutTitle', label: 'Heading', max: 60 },
    { key: 'about', label: 'About the pharmacy', type: 'area', max: 900 },
    { key: 'photos', label: 'Photos', type: 'images', limit: 6 },
  ] },
  { title: 'Services', fields: [
    { key: 'services', label: 'Services', type: 'list', limit: 6, add: 'Add service',
      item: [{ key: 'title', label: 'Service', max: 40 }, { key: 'text', label: 'Short description', max: 140 }] },
  ] },
  { title: 'Questions and answers', fields: [
    { key: 'faqs', label: 'Questions', type: 'list', limit: 8, add: 'Add question',
      item: [{ key: 'q', label: 'Question', max: 100 }, { key: 'a', label: 'Answer', type: 'area', max: 400 }] },
  ] },
  { title: 'Contact', fields: [
    { key: 'phone', label: 'Phone', max: 20 },
    { key: 'whatsapp', label: 'WhatsApp number', max: 20 },
    { key: 'email', label: 'Email', max: 80 },
    { key: 'address', label: 'Pharmacy address', type: 'area', max: 200, required: true },
    { key: 'timings', label: 'Opening hours', type: 'area', max: 120 },
    { key: 'mapUrl', label: 'Google Maps link', max: 400 },
    { key: 'instagram', label: 'Instagram link', max: 200 },
    { key: 'facebook', label: 'Facebook link', max: 200 },
  ] },
  { title: 'Website settings', fields: [
    { key: 'siteUrl', label: 'Website address', max: 120, help: 'Used in the counter QR code. Example: https://yourpharmacy.in' },
    { key: 'showQty', label: 'Show the exact quantity of each medicine', type: 'check', help: 'When off, visitors see only In stock, Low stock or Out of stock.' },
  ] },
];

export const safeUrl = (u) => {
  try { const x = new URL(/^https?:\/\//i.test(u) ? u : `https://${u}`); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') ? x.href : ''; }
  catch { return ''; }
};
export const safeImage = (u) => (/^(https:\/\/|data:image\/|\/demo\/)/.test(u || '') ? u : '');
export const waLink = (number, text) => {
  let d = String(number || '').replace(/\D/g, '').replace(/^0+/, '');
  if (d.length === 10) d = `91${d}`;
  return d.length >= 11 ? `https://wa.me/${d}?text=${encodeURIComponent(text)}` : '';
};
export const telLink = (n) => (n ? `tel:${String(n).replace(/[^\d+]/g, '')}` : '');
export const rupees = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n);
export const showDate = (ms) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(ms));
export const showDateTime = (ms) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(ms));
