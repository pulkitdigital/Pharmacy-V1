// Pictures that explain something, drawn with real text so they stay readable on phones and to screen readers.

const STATES = [['ok', 'In stock'], ['low', 'Low stock'], ['out', 'Out of stock']];
/** One bar for the whole list, from the published stock. */
export function StockBar({ items }) {
  const n = (s) => items.filter((i) => i.s === s).length, list = STATES.map(([s, name]) => [s, name, n(s)]).filter(([, , count]) => count);
  return (
    <div className="stockbar">
      <div className="track" aria-hidden="true">{list.map(([s, , count]) => <i key={s} className={s} style={{ flexGrow: count }} />)}</div>
      <ul>{list.map(([s, name, count]) => <li key={s} className={s}><b>{count.toLocaleString('en-IN')}</b> {name.toLowerCase()}</li>)}</ul>
    </div>
  );
}

const Mark = ({ n }) => <sup className="mk" aria-hidden="true">{n}</sup>;
const STRIP = [
  ['Salt and strength', 'Both should match your prescription, even when the brand name is different.'],
  ['Red line', 'A red line means the medicine is given only on a doctor\'s prescription.'],
  ['Batch number', 'We need it if you return a strip or report a problem.'],
  ['Expiry', 'Use it only up to the end of this month.'],
  ['MRP', 'The most any shop can charge. Tax is already in it.'],
  ['Storage', 'Heat spoils medicine. Do not leave it in a car or near a stove.'],
];
/** The printed side of a strip, with numbers that match the list. */
export function StripGuide() {
  return (
    <section className="strip-guide" id="strip"><div className="w">
      <div className="heading"><h2>How to read a medicine strip</h2><p>Check these six things before you take it home.</p></div>
      <div className="strip" role="img" aria-label="The back of a sample medicine strip with salt, red line, batch, expiry, MRP and storage marked">
        <span className="redline" /><Mark n={2} />
        <div className="print">
          <p className="salt"><Mark n={1} />Amoxicillin Capsules IP <b>500 mg</b></p>
          <p className="law">SCHEDULE H PRESCRIPTION DRUG. CAUTION: Not to be sold by retail without the prescription of a Registered Medical Practitioner.</p>
          <p><Mark n={6} />Store below 30°C, away from light and moisture.</p>
        </div>
        <div className="stamp"><p><Mark n={3} />B.No. SAMPLE1</p><p className="in">MFG 08/2026</p><p><Mark n={4} />EXP 07/2028</p><p><Mark n={5} />MRP ₹80.00 for 10</p><p className="in">Incl. of all taxes</p></div>
      </div>
      <ol className="legend">{STRIP.map(([name, text]) => <li key={name}><b>{name}</b>{text}</li>)}</ol>
    </div></section>
  );
}

const HOUR = /(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)/gi;
/** Reads "Every day, 8 am to 10 pm". Anything less certain returns null, and the hours show as plain text. */
export function readHours(text) {
  const line = (text || '').trim();
  if (!line || /[\n;]/.test(line) || !/^(every ?day|daily|all days|all 7 days|open daily)/i.test(line)) return null;
  const t = [...line.matchAll(HOUR)].map(([, h, m, half]) => (h % 12) + (m || 0) / 60 + (half.toLowerCase() === 'pm' ? 12 : 0));
  if (t.length !== 2) return null;
  const [from, to] = [t[0], t[1] || 24];
  return to > from ? { from, to } : null;
}
export function indiaHour(now = Date.now()) { const d = new Date(now + 5.5 * 36e5); return d.getUTCHours() + d.getUTCMinutes() / 60; }

/** The day as a bar, with the open hours filled and the time now in India. */
export function DayBar({ timings }) {
  const h = readHours(timings);
  if (!h) return null;
  const now = indiaHour(), open = now >= h.from && now < h.to, at = (x) => `${(x / 24) * 100}%`;
  return (
    <div className="daybar">
      <p className={open ? 'now open' : 'now'}>{open ? 'Open now' : 'Closed now'}</p>
      <div className="day" aria-hidden="true"><i style={{ left: at(h.from), width: at(h.to - h.from) }} /><span style={{ left: at(now) }} /></div>
      <div className="ticks" aria-hidden="true"><span>12 am</span><span>6 am</span><span>12 pm</span><span>6 pm</span><span>12 am</span></div>
    </div>
  );
}

const ZONES = [[2, 8, 'Between 2 and 8°C', 'Fridge, not the freezer. Most insulin that is not opened yet.', 'cold'], [0, 25, 'Below 25°C', 'The coolest room. Many capsules and creams.', 'cool'], [0, 30, 'Below 30°C', 'A dry cupboard away from the kitchen. Many tablets.', 'room']];
export function StorageGuide() {
  return (
    <section id="storage"><div className="w storage">
      <div className="heading"><h2>Where to keep medicines at home</h2><p>The strip or box says which one. Follow that first.</p></div>
      <div className="temps">
        {ZONES.map(([from, to, name, text, k]) => <div key={k} className={k}><div className="deg" aria-hidden="true"><i style={{ left: `${(from / 45) * 100}%`, width: `${((to - from) / 45) * 100}%` }} /></div><p><b>{name}</b>{text}</p></div>)}
        <div className="scale" aria-hidden="true">{[0, 10, 20, 30, 40].map((t) => <span key={t} style={{ left: `${(t / 45) * 100}%` }}>{t}°</span>)}</div>
      </div>
    </div></section>
  );
}

/** What a photo of a prescription has to show. */
export function PrescriptionGuide() {
  return (
    <figure className="rx-guide">
      <figcaption>What the photo should show</figcaption>
      <div className="paper">
        <div className="top"><p><Mark n={1} /><b>Doctor's name and registration number</b></p><p><Mark n={2} />Date</p></div>
        <p><Mark n={3} />Patient's name and age</p>
        <p className="sym" aria-hidden="true">Rx</p>
        <p><Mark n={4} />Each medicine, with its strength</p><i /><p><Mark n={5} />How many times a day, for how many days</p><i />
        <p className="sign"><Mark n={6} />Doctor's signature</p>
      </div>
    </figure>
  );
}

export function Route() {
  return (
    <ol className="route">
      <li><b>You send it</b>A clear photo by WhatsApp or email, or bring it to the counter.</li>
      <li><b>We check the shelf</b>We tell you what is here and what has to be ordered.</li>
      <li><b>You show the original</b>Prescription medicines are given only after we see it.</li>
      <li><b>You take the bill</b>Match the batch and expiry on the bill with the strip.</li>
    </ol>
  );
}
