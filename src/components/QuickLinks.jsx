import { Link } from 'react-router';
import { Icon } from './Icon.jsx';

export default function QuickLinks({ links, label = 'On this page' }) {
  return (
    <nav className="quick" aria-label={label}>
      {links.map(([to, icon, text]) => (
        <Link key={to} to={to}>
          <Icon name={icon} />
          {text}
          <Icon name="chev" />
        </Link>
      ))}
    </nav>
  );
}
