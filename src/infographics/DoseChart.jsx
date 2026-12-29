/* Each tablet stands at its hour on a line from 6 am to midnight */
const ROWS = [
  ['OD', '1-0-0', 'Once a day', [8]],
  ['BD', '1-0-1', 'Twice a day', [8, 20]],
  ['TDS', '1-1-1', 'Three times a day', [8, 14, 20]],
  ['QID', '1-1-1-1', 'Four times a day', [8, 12, 16, 20]],
  ['HS', '', 'At bedtime', [22]],
];
const HOURS = [
  [8, '8 am'],
  [14, '2 pm'],
  [20, '8 pm'],
];
const at = hour => `${((hour - 6) / 18) * 100}%`;

export default function DoseChart() {
  return (
    <div className="g-dose">
      <div className="g-dose-head" aria-hidden="true">
        <span />
        <p>
          {HOURS.map(([hour, label]) => (
            <b key={hour} style={{ left: at(hour) }}>
              {label}
            </b>
          ))}
        </p>
      </div>
      <ul>
        {ROWS.map(([code, pattern, meaning, hours]) => (
          <li key={code}>
            <p>
              <b>{code}</b>
              {pattern && <em>{pattern}</em>}
              <span>{meaning}</span>
            </p>
            <div aria-hidden="true">
              {hours.map(h => (
                <i key={h} style={{ left: at(h) }} />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
