/* Small pieces that show the details from data/store.js */
import { DETAILS, HOLIDAYS, HOURS, SAMPLE, STORE_NAME } from '../data/store.js';
import { useNow } from '../hooks/useNow.js';
import { DAYS, clock, openStatus, storeTime } from '../utils/hours.js';
import { LINKS } from '../utils/links.js';

/* <Detail name="phone" /> prints the detail, as a link where that helps */
export function Detail({ name }) {
  const value = DETAILS[name];
  if (!value) return <span className="todo">To be added</span>;
  return LINKS[name] ? <a href={LINKS[name](value)}>{value}</a> : value;
}

export function FactList({ facts, oneColumn, plain }) {
  return (
    <dl className={plain ? undefined : oneColumn ? 'facts one' : 'facts'}>
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function OpenStatus() {
  const now = useNow();
  return <span>{now ? openStatus(now) : 'See store hours'}</span>;
}

export function HoursTable() {
  const now = useNow(),
    today = now && storeTime(now).day;
  return (
    <table>
      <caption className="sr">Opening hours</caption>
      <tbody className="hours">
        {[1, 2, 3, 4, 5, 6, 0].map(i => (
          <tr key={i} className={i === today ? 'today' : undefined}>
            <th scope="row">{DAYS[i]}</th>
            <td>{HOURS[i] ? HOURS[i].map(clock).join(' to ') : 'Closed'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function HoursCard() {
  return (
    <div className="card">
      <div className="row">
        <h2>Store hours</h2>
        <span className="pill">
          <OpenStatus />
        </span>
      </div>
      <HoursTable />
    </div>
  );
}

export function HolidayTable() {
  return (
    <table className="plain">
      <tbody>
        {HOLIDAYS.map(([day, time]) => (
          <tr key={day}>
            <th scope="row">{day}</th>
            <td>{time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function MapButton() {
  if (!DETAILS.address) return null;
  return (
    <a
      className="btn"
      href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(DETAILS.address)}
    >
      Open in Google Maps
    </a>
  );
}

export function SampleNote() {
  return SAMPLE ? <p className="sample">Sample details shown. Replace before publishing.</p> : null;
}

export function LicenceCard() {
  return (
    <div className="cert">
      <p className="cert-t">Licence details</p>
      <FactList
        plain
        facts={[
          ['Store', STORE_NAME],
          ['Drug licence numbers', <Detail name="licence" />],
          ['Registered pharmacist', <Detail name="pharmacist" />],
          ['State Pharmacy Council registration', <Detail name="registration" />],
          ['Licensing authority', 'Food Safety and Drug Administration, Uttar Pradesh'],
        ]}
      />
      <SampleNote />
    </div>
  );
}
