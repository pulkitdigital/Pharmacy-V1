import Section from '../components/Section.jsx';

/* Days a medicine usually lasts once opened. `upTo` marks a range. */
const ROWS = [
  { name: 'ORS mixed with water', days: 1, label: '24 hours', tip: 'Make a fresh lot every day.' },
  {
    name: 'Antibiotic syrup mixed with water',
    days: 7,
    upTo: 14,
    label: '7 to 14 days',
    tip: 'Ask if it needs the fridge, and shake before use.',
  },
  { name: 'Eye drops', days: 28, label: 'About 4 weeks', tip: 'Write the opening date on the bottle.' },
];
const REST = [
  ['Tablets in a strip', 'Until the printed expiry date. Do not cut or empty the strip early.'],
  ['Other syrups', 'It varies. Look for “use within” on the label.'],
  ['Creams and ointments', 'Look for the open-jar symbol. Throw it away if the smell or colour changes.'],
];
const width = days => `${(days / 28) * 100}%`;

export default function OpenedChart() {
  return (
    <Section
      id="opened"
      tone="tint"
      title="How long can you use it after opening?"
      lead="The printed expiry date is for a sealed pack. Once opened, many medicines last a shorter time."
    >
      <ul className="g-open">
        {ROWS.map(r => (
          <li key={r.name}>
            <p>
              <b>{r.name}</b>
              {r.tip}
            </p>
            <div>
              {r.upTo && <u style={{ width: width(r.upTo) }} />}
              <i style={{ width: width(r.days) }} />
              <strong style={{ '--end': width(r.upTo ?? r.days) }}>{r.label}</strong>
            </div>
          </li>
        ))}
      </ul>
      <p className="g-weeks" aria-hidden="true">
        {['Opened', '1 week', '2 weeks', '3 weeks', '4 weeks'].map(w => (
          <span key={w}>{w}</span>
        ))}
      </p>
      <dl className="g-rest">
        {REST.map(([name, text]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="small">The label on your pack always comes first.</p>
    </Section>
  );
}
