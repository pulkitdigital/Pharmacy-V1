import { useSavedList } from '../hooks/useSavedList.js';

const ITEMS = [
  'Adhesive bandages',
  'Sterile gauze pads',
  'Crepe bandage',
  'Medical tape',
  'Antiseptic cream or liquid',
  'Digital thermometer',
  'ORS sachets',
  'Disposable gloves',
  'Small scissors',
  'Emergency numbers on paper',
];

/* Ticks are remembered in this browser only */
export default function FirstAidChecklist() {
  const [saved, save] = useSavedList('first-aid-box');
  const packed = ITEMS.filter(item => saved.includes(item));
  const toggle = item => save(packed.includes(item) ? packed.filter(p => p !== item) : [...packed, item]);
  return (
    <section className="aidbox" id="aidbox">
      <div>
        <h2>Pack a home first aid box</h2>
        <p>Tick what you already have. Bring the rest of the list to the store.</p>
        <p className="count" role="status">
          {packed.length === ITEMS.length
            ? 'Your box is complete.'
            : `${packed.length} of ${ITEMS.length} packed`}
        </p>
      </div>
      <ul>
        {ITEMS.map(item => (
          <li key={item}>
            <label>
              <input type="checkbox" checked={packed.includes(item)} onChange={() => toggle(item)} /> {item}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
