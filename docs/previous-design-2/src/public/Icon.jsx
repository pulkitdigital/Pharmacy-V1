// Simple line icons, drawn for this site. Decorative only: the text next to them says the same thing.
const PATHS = {
  pharmacy: 'M12 6v12M6 12h12',
  clock: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
  pin: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  phone: 'M5 4h4l1.5 4.5L8 10.5a12 12 0 0 0 5.5 5.5l2-2.5L20 15v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l4.5 4.5',
  paper: 'M7 3h7l4 4v14H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M14 3v4h4M9 12h6M9 16h4',
  pill: 'M8.5 3.5h7a1 1 0 0 1 1 1V7h-9V4.5a1 1 0 0 1 1-1M8 7h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2M12 11v6M9 14h6',
  truck: 'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  heart: 'M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20',
  shop: 'M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M10 20v-5h4v5',
  arrow: 'M7 17L17 7M9 7h8v8',
  chat: 'M4 5h16v11H10l-4 4v-4H4z',
};

export default function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[name]} /></svg>;
}

/** Picks an icon from the words the owner wrote for a service. */
export function serviceIcon(title) {
  const t = title.toLowerCase();
  if (/deliver|courier|डिलीवरी/.test(t)) return 'truck';
  if (/order|request|ऑर्डर/.test(t)) return 'box';
  if (/bp|sugar|check|test|blood|जांच|जाँच/.test(t)) return 'heart';
  if (/prescription|पर्च/.test(t)) return 'paper';
  return 'pill';
}
