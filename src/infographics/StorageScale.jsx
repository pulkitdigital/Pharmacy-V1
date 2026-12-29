import Photo from '../components/Photo.jsx';

/* Drawn to scale, from -5 to 50 degrees Celsius */
const LOW = -5;
const HIGH = 50;
const ZONES = [
  {
    from: 30,
    to: 50,
    tone: 'hot',
    title: 'Above 30 °C: too hot',
    text: 'A parked car, a sunny window or a shelf above the stove. Heat can spoil a medicine before its expiry date.',
  },
  {
    from: 8,
    to: 30,
    tone: 'room',
    title: 'Up to 30 °C: a dry cupboard',
    text: 'Most tablets, capsules and syrups. Some packs say “below 25 °C”, so read yours. Not the bathroom or kitchen.',
  },
  {
    from: 2,
    to: 8,
    tone: 'cold',
    title: '2 to 8 °C: the fridge',
    text: 'Unopened insulin. Middle shelf, not the door.',
  },
  {
    from: -5,
    to: 0,
    tone: 'ice',
    title: '0 °C and below: never',
    text: 'Insulin that has frozen must not be used.',
  },
];
const at = degrees => `${((HIGH - degrees) / (HIGH - LOW)) * 100}%`;
const height = (from, to) => `${((to - from) / (HIGH - LOW)) * 100}%`;

export default function StorageScale({ id }) {
  return (
    <section className="g-store" id={id}>
      <Photo name="syrup" alt="Amber glass medicine bottles" width={900} height={1100} />
      <div>
        <h2>Where should you keep it at home?</h2>
        <p className="lead">Look for the storage line on the pack, then find it on this scale.</p>
        <div className="g-temp">
          <div className="g-tube" aria-hidden="true">
            {[50, 40, 30, 20, 8, 2].map(d => (
              <span key={d} style={{ top: at(d) }}>
                {d}°
              </span>
            ))}
            {ZONES.map(z => (
              <i key={z.tone} className={z.tone} style={{ top: at(z.to), height: height(z.from, z.to) }} />
            ))}
          </div>
          <ul>
            {ZONES.map(z => (
              <li key={z.tone} className={z.tone} style={{ top: at(z.to), minHeight: height(z.from, z.to) }}>
                <strong>{z.title}</strong>
                {z.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
