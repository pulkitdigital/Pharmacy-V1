/* Minutes before and after a 20 minute meal, drawn to scale */
const START = -120;
const END = 180;
const ROWS = [
  {
    name: 'Empty stomach',
    text: 'About 1 hour before food, or 2 hours after.',
    bars: [
      [-120, -60],
      [140, 180],
    ],
  },
  { name: 'Before food', text: 'Around 30 minutes before you eat.', bars: [[-40, -20]] },
  { name: 'With food', text: 'During the meal, or straight after it.', bars: [[0, 25]] },
  { name: 'After food', text: 'Within about 30 minutes of finishing.', bars: [[20, 50]] },
];
const at = minute => `${((minute - START) / (END - START)) * 100}%`;

export default function MealChart() {
  return (
    <div className="g-meal">
      <ul>
        {ROWS.map(row => (
          <li key={row.name}>
            <p>
              <b>{row.name}</b>
              {row.text}
            </p>
            <div aria-hidden="true">
              <u style={{ left: at(0), width: `${(20 / (END - START)) * 100}%` }} />
              {row.bars.map(([a, b]) => (
                <i key={a} style={{ left: at(a), width: `${((b - a) / (END - START)) * 100}%` }} />
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="g-axis" aria-hidden="true">
        <span style={{ left: at(-60) }}>1 h before</span>
        <span className="on" style={{ left: at(10) }}>
          Meal
        </span>
        <span style={{ left: at(140) }}>2 h after</span>
      </p>
    </div>
  );
}
