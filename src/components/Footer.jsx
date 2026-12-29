import { Link } from 'react-router';
import { STORE_NAME } from '../data/store.js';
import { ROUTES } from '../routes.jsx';
import { Icon } from './Icon.jsx';
import { Detail, SampleNote } from './Store.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="foot">
        <div>
          <p className="logo">
            <span>
              {STORE_NAME}
              <small>Chemists and Druggists</small>
            </span>
          </p>
          {[
            ['pin', 'address'],
            ['phone', 'phone'],
            ['mail', 'email'],
          ].map(([icon, name]) => (
            <p className="fi" key={name}>
              <Icon name={icon} />
              <span>
                <Detail name={name} />
              </span>
            </p>
          ))}
        </div>
        <div>
          <h2>Licence details</h2>
          <p>
            Drug licence: <Detail name="licence" />
          </p>
          <p>
            Registered pharmacist: <Detail name="pharmacist" />
          </p>
          <p>
            Pharmacist registration: <Detail name="registration" />
          </p>
        </div>
        <div>
          <h2>Pages</h2>
          {ROUTES.slice(1).map(r => (
            <Link key={r.path} to={r.path}>
              {r.longLabel ?? r.label}
            </Link>
          ))}
        </div>
      </div>
      <SampleNote />
      <p className="fine">
        This website gives information only. No medicine is sold or booked here. It does not replace advice
        from your doctor. In an emergency call 112.
      </p>
    </footer>
  );
}
