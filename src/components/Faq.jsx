import { Link } from 'react-router';
import { Icon, IconBadge } from './Icon.jsx';
import { Detail, OpenStatus } from './Store.jsx';

function AskCard() {
  return (
    <div className="askcard">
      <IconBadge name="chat" />
      <h3>Still not sure?</h3>
      <p>Ask the store. For a dose, ask for the pharmacist.</p>
      <ul>
        <li>
          <Icon name="phone" />
          <Detail name="phone" />
        </li>
        <li>
          <Icon name="clock" />
          <OpenStatus />
        </li>
      </ul>
      <Link className="btn" to="/contact">
        Contact the store
      </Link>
    </div>
  );
}

export default function Faq({ id, title, items }) {
  return (
    <section className="band faq" id={id}>
      <div className="faq-side">
        <h2>{title}</h2>
        <p className="lead">Short answers to what people ask us most.</p>
        <AskCard />
      </div>
      <div className="faq-list">
        {items.map(([question, answer], i) => (
          <details key={question} open={i === 0}>
            <summary>
              {question}
              <span className="tog">
                <Icon name="down" />
              </span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
