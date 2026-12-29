import { Icon, IconBadge } from './Icon.jsx';
import Photo from './Photo.jsx';
import Section from './Section.jsx';

/* One card: { icon, title, text } */
function CardBody({ icon, title, text }) {
  return (
    <>
      <IconBadge name={icon} />
      <h3>{title}</h3>
      <p>{text}</p>
    </>
  );
}

/* Bare grid of cards. className: tiles, careful or myth */
export function CardGrid({ items, className }) {
  return (
    <div className={className ?? `tiles n${items.length}`}>
      {items.map(item => (
        <article key={item.title}>
          <CardBody {...item} />
        </article>
      ))}
    </div>
  );
}

export function CardSection({ items, ...section }) {
  return (
    <Section {...section}>
      <CardGrid items={items} />
    </Section>
  );
}

export function DarkSection({ id, title, items }) {
  return (
    <section className="cannot" id={id}>
      <h2>{title}</h2>
      <CardGrid items={items} className="" />
    </section>
  );
}

export function Steps({ items, ...section }) {
  return (
    <Section {...section}>
      <ol className="h-steps">
        {items.map(item => (
          <li key={item.title}>
            <h3>
              <Icon name={item.icon} />
              {item.title}
            </h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* Photo on top, text below */
export function PhotoCard({ id, photo, alt, label, title, text, children }) {
  return (
    <article id={id}>
      <Photo name={photo} alt={alt} width={700} height={560} />
      <div>
        {label && <small>{label}</small>}
        <h3>{title}</h3>
        <p>{text}</p>
        {children}
      </div>
    </article>
  );
}

export function TickList({ items, ...rest }) {
  return (
    <ul className="ticks" {...rest}>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/* Photo beside text. flip puts the photo on the right */
export function PhotoSection({ id, photo, alt, flip, children }) {
  return (
    <section className={flip ? 'h-desk flip' : 'h-desk'} id={id}>
      <Photo name={photo} alt={alt} width={900} height={720} />
      <div>{children}</div>
    </section>
  );
}
