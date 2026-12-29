import { useState } from 'react';
import Photo from '../components/Photo.jsx';
import { useNow } from '../hooks/useNow.js';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/* A strip marked 05/2028 can be used until the last day of May 2028 */
function check(now, month, year) {
  const left = (year - now.getFullYear()) * 12 + month - now.getMonth();
  const last = `${new Date(year, month + 1, 0).getDate()} ${MONTHS[month]} ${year}`;
  if (left < 0)
    return {
      tone: 'bad',
      title: 'Expired. Do not use it.',
      text: `Its last day was ${last}. Ask us how to throw it away safely.`,
    };
  if (left < 3)
    return {
      tone: 'soon',
      title: 'Expires soon',
      text: `Last day of use: ${last}. Plan a replacement if you still need it.`,
    };
  return {
    tone: '',
    title: 'In date',
    text: `Last day of use: ${last}, if it was stored properly. Once opened, syrups and eye drops can expire sooner. Check the label.`,
  };
}

export default function ExpiryChecker() {
  const now = useNow();
  const [picked, setPicked] = useState({});
  const month = picked.month ?? now?.getMonth() ?? 0,
    year = picked.year ?? (now ? now.getFullYear() + 1 : '');
  const result = now && check(now, month, year);
  return (
    <section className="h-exp" id="expiry">
      <Photo name="strip" alt="Strip of white tablets" width={900} height={760} />
      <div>
        <h2>Is that strip at home still in date?</h2>
        <p>Find “EXP” on the strip and choose the same month and year.</p>
        <div className="pick">
          <label>
            Month
            <select value={month} onChange={e => setPicked({ ...picked, month: Number(e.target.value) })}>
              {MONTHS.map((name, i) => (
                <option key={name} value={i}>
                  {String(i + 1).padStart(2, '0')} {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Year
            <select value={year} onChange={e => setPicked({ ...picked, year: Number(e.target.value) })}>
              {now &&
                Array.from({ length: 10 }, (_, i) => now.getFullYear() - 3 + i).map(y => (
                  <option key={y}>{y}</option>
                ))}
            </select>
          </label>
        </div>
      </div>
      <div className={`verdict ${result?.tone ?? ''}`} role="status">
        {result && (
          <>
            <b>{result.title}</b>
            <p>{result.text}</p>
          </>
        )}
      </div>
    </section>
  );
}
