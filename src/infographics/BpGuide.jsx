import Photo from '../components/Photo.jsx';
import Section from '../components/Section.jsx';

/* x and y are percentages of the photo */
const POINTS = [
  { x: 9, y: 20, title: 'Cuff on a bare upper arm', text: 'Not over a sleeve. Keep the arm at heart level.' },
  {
    x: 38,
    y: 30,
    title: 'Mark over the artery',
    text: 'The line on the cuff sits on the inner side of the elbow.',
  },
  { x: 92, y: 34, title: 'Upper number', text: 'Pressure when the heart beats (SYS).' },
  { x: 88, y: 43, title: 'Lower number', text: 'Pressure when the heart rests (DIA).' },
  { x: 83, y: 52, title: 'Pulse', text: 'Heartbeats in one minute (PUL).' },
];

export default function BpGuide({ id }) {
  return (
    <Section
      id={id}
      title="How to read a blood pressure monitor"
      lead="Sit quietly for five minutes first, with your back supported and feet flat on the floor."
    >
      <div className="g-photo">
        <figure>
          <Photo name="bp" alt="Blood pressure monitor with the cuff on an arm" width={1140} height={900} />
          {POINTS.map((p, i) => (
            <i key={p.title} aria-hidden="true" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              {i + 1}
            </i>
          ))}
        </figure>
        <ol className="need">
          {POINTS.map(p => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              {p.text}
            </li>
          ))}
        </ol>
      </div>
      <p className="small">
        A home reading is not a diagnosis. Write it down with the date and show your doctor.
      </p>
    </Section>
  );
}
