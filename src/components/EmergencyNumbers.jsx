import { IconBadge } from './Icon.jsx';

const NUMBERS = [
  { number: '112', label: 'Any emergency', icon: 'alert' },
  { number: '108', label: 'Ambulance', icon: 'van' },
  { number: '1800-180-3024', label: 'Report a side effect (PvPI)', icon: 'pill' },
];

export default function EmergencyNumbers() {
  return (
    <section className="sos">
      <h2>Keep these numbers handy</h2>
      <ul>
        {NUMBERS.map(({ number, label, icon }) => (
          <li key={number}>
            <a href={'tel:' + number.replaceAll('-', '')}>
              <IconBadge name={icon} />
              <span>
                <b>{number}</b>
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
