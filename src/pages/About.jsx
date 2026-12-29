import { Link } from 'react-router';
import { CardSection, DarkSection, PhotoCard, PhotoSection, Steps } from '../components/Cards.jsx';
import Faq from '../components/Faq.jsx';
import Hero from '../components/Hero.jsx';
import QuickLinks from '../components/QuickLinks.jsx';
import Section from '../components/Section.jsx';
import { Detail, FactList, SampleNote } from '../components/Store.jsx';
import VisitSection from '../components/VisitSection.jsx';
import { TEAM } from '../data/store.js';

const DAY = [
  ['8 am', 'Read the fridge temperature and write it down', 'Cold medicines stay usable'],
  [
    '11 am',
    'Unpack deliveries and match each batch with its bill',
    'Every strip can be traced to its supplier',
  ],
  ['3 pm', 'Go through one shelf for near-expiry packs', 'Old stock leaves before it reaches you'],
  ['6 pm', 'Busiest hour, with the pharmacist at the front', 'Your questions get answered in the rush too'],
  ['10 pm', 'Close the registers and lock restricted medicines', 'Records are complete every night'],
];

const initials = name =>
  name
    .split(' ')
    .map(word => word[0])
    .join('');

export default function About() {
  return (
    <>
      <Hero
        title="A medical store that takes time to explain"
        lead="Medicines help only when they are the right ones, taken the right way. So our work starts with reading, checking and explaining."
        photo="aisle"
        alt="Aisle inside a pharmacy with stocked shelves"
        icon="pin"
        caption={<Detail name="address" />}
      >
        <div className="panel">
          <FactList
            facts={[
              ['Where', <Detail name="area" />],
              ['Pharmacist', <Detail name="pharmacist" />],
              ['We speak', <Detail name="languages" />],
              ['Licensed by', 'FSDA, Uttar Pradesh'],
            ]}
          />
        </div>
      </Hero>
      <QuickLinks
        links={[
          ['#team', 'chat', 'Meet the team'],
          ['#day', 'clock', 'A day at the store'],
          ['#care', 'shield', 'How we store medicines'],
          ['/licence', 'doc', 'See our licence'],
        ]}
      />

      <CardSection
        title="What you can expect"
        lead="Every visit, whoever is at the counter."
        items={[
          {
            icon: 'shield',
            title: 'A pharmacist in charge',
            text: 'Prescription medicines are given by, or under the personal supervision of, a registered pharmacist.',
          },
          {
            icon: 'receipt',
            title: 'A bill every time',
            text: 'Keep it. It helps with returns, insurance claims and tracing a batch.',
          },
          {
            icon: 'clock',
            title: 'No expired stock',
            text: 'Expired medicine comes off the shelf and is never sold. Check the date yourself too.',
          },
          {
            icon: 'chat',
            title: 'An honest no',
            text: 'If you need a prescription and do not have one, we will ask you to see a doctor first.',
          },
        ]}
      />

      <PhotoSection photo="people" alt="Two customers looking at a product in a pharmacy">
        <h2>How we started</h2>
        <p>
          <Detail name="story" />
        </p>
        <SampleNote />
        <div className="actions">
          <Link className="btn" to="/contact">
            Visit the store
          </Link>
        </div>
      </PhotoSection>

      <Section id="team" title="People at the counter" lead="Ask for them by name.">
        <ul className="team">
          {TEAM.map(p => (
            <li key={p.name}>
              <b aria-hidden="true">{initials(p.name)}</b>
              <h3>{p.name}</h3>
              <strong>{p.role}</strong>
              <p>{p.note}</p>
            </li>
          ))}
        </ul>
        <SampleNote />
      </Section>

      <Section
        id="day"
        tone="tint"
        title="A day at the store"
        lead="What happens behind the counter while you go about yours."
      >
        <ol className="g-day">
          {DAY.map(([time, work, why]) => (
            <li key={time}>
              <b>{time}</b>
              <strong>{work}</strong>
              <p>{why}</p>
            </li>
          ))}
        </ol>
        <SampleNote />
      </Section>

      <Section id="care" title="How we look after medicines">
        <div className="goods n3">
          <PhotoCard
            photo="stock"
            alt="Pharmacist checking shelves of medicine boxes"
            title="Shelves"
            text="Dry and out of direct sunlight, with the earliest expiry in front."
          />
          <PhotoCard
            photo="gel"
            alt="Bottle of hand sanitiser"
            title="Clean counter"
            text="Loose tablets are never handled with bare hands."
          />
          <PhotoCard
            photo="syrup"
            alt="Amber medicine bottles"
            title="Cold storage"
            text="Medicines that need a fridge stay in one until you collect them."
          />
        </div>
      </Section>

      <DarkSection
        title="What we ask of you"
        items={[
          {
            icon: 'chat',
            title: 'Tell us everything',
            text: 'Allergies, pregnancy, and every other medicine you take, including herbal ones.',
          },
          {
            icon: 'doc',
            title: 'Bring the original',
            text: 'A clear, dated and signed prescription saves you a second trip.',
          },
          {
            icon: 'search',
            title: 'Check before you go',
            text: 'Match the strip with your prescription while we are there to help.',
          },
        ]}
      />

      <Steps
        title="If we get something wrong"
        items={[
          {
            icon: 'chat',
            title: 'Come back',
            text: 'Bring the medicine, the pack and the bill. Do not take any more of it.',
          },
          {
            icon: 'search',
            title: 'We check',
            text: 'The pharmacist compares it with your prescription and our records.',
          },
          { icon: 'check', title: 'We fix it', text: 'You get the right medicine and a clear explanation.' },
          {
            icon: 'doc',
            title: 'We record it',
            text: 'The mistake is noted, so the same thing does not happen again.',
          },
        ]}
      />

      <Faq
        title="About the store"
        items={[
          [
            'Is a pharmacist always there?',
            'A registered pharmacist supervises prescription medicines. Call first if you want to speak to them in person.',
          ],
          [
            'Can I return a medicine?',
            'Ask at the counter with the bill and the sealed pack. Medicines kept in a fridge usually cannot be taken back.',
          ],
          ['Do you help older customers?', 'Yes. Ask us to write the dose in large letters on the pack.'],
        ]}
      />
      <VisitSection />
    </>
  );
}
