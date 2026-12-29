import { Link } from 'react-router';
import { STORE_NAME } from '../data/store.js';
import { Detail, FactList, HoursCard, MapButton } from './Store.jsx';

/* Hours and location, at the end of most pages */
export default function VisitSection() {
  return (
    <section className="h-visit" id="visit">
      <HoursCard />
      <div className="card">
        <h2>{STORE_NAME}</h2>
        <p>
          <Detail name="address" />
        </p>
        <p className="small">
          <Detail name="landmark" />. <Detail name="parking" />.
        </p>
        <FactList
          plain
          facts={[
            ['Phone', <Detail name="phone" />],
            ['WhatsApp', <Detail name="whatsapp" />],
            ['Quiet hours', <Detail name="quiet" />],
            ['Holidays', <Detail name="holidays" />],
          ]}
        />
        <div className="actions">
          <MapButton />
          <Link className="btn ghost" to="/contact">
            Contact page
          </Link>
        </div>
      </div>
    </section>
  );
}
