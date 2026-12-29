import { useState } from 'react';
import { useNow } from '../hooks/useNow.js';

const SIZE = 10;

function runOut(now, left, perDay) {
  const days = Math.floor(left / perDay);
  if (!days) return 'Not enough left for a full day. Time for a refill.';
  const last = new Date(now);
  last.setDate(last.getDate() + days);
  return `${left} left. They last ${days} ${days === 1 ? 'day' : 'days'}, until ${last.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}.`;
}

export default function RefillStrip() {
  const now = useNow();
  const [taken, setTaken] = useState([0, 1, 2]),
    [perDay, setPerDay] = useState(1);
  const toggle = i => setTaken(taken.includes(i) ? taken.filter(t => t !== i) : [...taken, i]);
  return (
    <section className="band refill" id="refill">
      <div>
        <h2>When will your strip run out?</h2>
        <p>Tap the tablets you have already taken and choose how many you take in a day.</p>
        <label htmlFor="perday">Tablets a day</label>
        <select id="perday" value={perDay} onChange={e => setPerDay(Number(e.target.value))}>
          <option>1</option>
          <option>2</option>
          <option>3</option>
        </select>
        <p className="answer" role="status">
          {now && runOut(now, SIZE - taken.length, perDay)}
        </p>
      </div>
      <div className="blister">
        <div id="pills" role="group" aria-label="Tablets in the strip">
          {Array.from({ length: SIZE }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={taken.includes(i)}
              aria-label={`Tablet ${i + 1} taken`}
              onClick={() => toggle(i)}
            />
          ))}
        </div>
        <p aria-hidden="true">Tap a tablet</p>
      </div>
    </section>
  );
}
