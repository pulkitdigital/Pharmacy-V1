import { Link } from 'react-router';
import Section from '../components/Section.jsx';

export default function NotFound() {
  return (
    <Section
      title="We cannot find that page"
      lead="The address may have changed. Try the search above, or start again from the home page."
    >
      <div className="actions">
        <Link className="btn" to="/">
          Go to the home page
        </Link>
        <Link className="btn ghost" to="/contact">
          Contact the store
        </Link>
      </div>
    </Section>
  );
}
