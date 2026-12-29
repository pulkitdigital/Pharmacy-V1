import { useState } from 'react';
import { Chips } from '../components/Panels.jsx';
import { PhotoCard } from '../components/Cards.jsx';
import Section from '../components/Section.jsx';

const GROUPS = [
  ['All', 'All'],
  ['Devices', 'Devices'],
  ['First aid', 'First aid'],
  ['Skin care', 'Skin care'],
  ['Hygiene', 'Hygiene'],
];
const PRODUCTS = [
  {
    photo: 'thermo',
    name: 'Digital thermometer',
    group: 'Devices',
    text: 'We show you how to use it before you leave.',
  },
  {
    photo: 'bp',
    name: 'Blood pressure monitor',
    group: 'Devices',
    text: 'Bring your old cuff if you need the same size.',
  },
  {
    photo: 'oxi',
    name: 'Pulse oximeter',
    group: 'Devices',
    text: 'Clips on a fingertip. Batteries at the counter.',
  },
  {
    photo: 'gauze',
    name: 'Gauze and dressings',
    group: 'First aid',
    text: 'Sterile packs in several sizes.',
  },
  { photo: 'crepe', name: 'Crepe bandage', group: 'First aid', text: 'Ask us how firmly to wrap it.' },
  {
    photo: 'sun',
    name: 'Sunscreen',
    group: 'Skin care',
    text: 'Check the SPF and the expiry date on the pack.',
  },
  {
    photo: 'moist',
    name: 'Moisturiser',
    group: 'Skin care',
    text: 'Tell us if your skin reacts to fragrance.',
  },
  {
    photo: 'gel',
    name: 'Hand sanitiser',
    group: 'Hygiene',
    text: 'Keep it away from flames and small children.',
  },
];

export default function ProductShelf({ onAsk }) {
  const [group, setGroup] = useState('All');
  return (
    <Section
      title="Everyday health, on our shelves"
      lead="See it at the store, or ask first if it is in stock."
      action={<Chips label="Filter products" options={GROUPS} value={group} onChange={setGroup} />}
    >
      <div className="goods">
        {PRODUCTS.filter(p => group === 'All' || p.group === group).map(p => (
          <PhotoCard key={p.name} photo={p.photo} alt={p.name} label={p.group} title={p.name} text={p.text}>
            <button type="button" onClick={() => onAsk(p.name)}>
              Ask about stock
            </button>
          </PhotoCard>
        ))}
      </div>
    </Section>
  );
}
