import { Link } from 'react-router';
import { CardGrid, PhotoSection, Steps } from '../components/Cards.jsx';
import EmergencyNumbers from '../components/EmergencyNumbers.jsx';
import Faq from '../components/Faq.jsx';
import { CoverHero } from '../components/Hero.jsx';
import { Icon } from '../components/Icon.jsx';
import Photo from '../components/Photo.jsx';
import QuickLinks from '../components/QuickLinks.jsx';
import Section from '../components/Section.jsx';
import { Detail, LicenceCard, OpenStatus } from '../components/Store.jsx';
import VisitSection from '../components/VisitSection.jsx';
import { PAYMENTS } from '../data/store.js';
import { useVisitPlan } from '../hooks/useVisitPlan.js';
import BpGuide from '../infographics/BpGuide.jsx';
import StorageScale from '../infographics/StorageScale.jsx';
import ExpiryChecker from '../tools/ExpiryChecker.jsx';
import ProductShelf from '../tools/ProductShelf.jsx';
import TopicPicker from '../tools/TopicPicker.jsx';
import VisitPlanner from '../tools/VisitPlanner.jsx';

const POINTS = [
  'Prescription medicines given under a registered pharmacist',
  'Name, strength and expiry date checked at the counter',
  'Printed bill with every purchase',
];
const TIPS = [
  {
    to: '/medicines#strip',
    photo: 'vit',
    alt: 'Bottle of capsules',
    title: 'Read the label before the first dose',
    text: 'Name, strength and expiry date. Ten seconds, every time.',
  },
  {
    to: '/prescription#refill',
    photo: 'organiser',
    alt: 'Pill organiser filled with capsules',
    title: 'Do not wait for the last tablet',
    text: 'Work out the day your strip runs out, and come a few days before.',
  },
  {
    to: '/services#aidbox',
    photo: 'aid',
    alt: 'Applying an adhesive bandage',
    title: 'Pack a first aid box',
    text: 'A short list for home, checked twice a year.',
  },
];
const PAY_ICONS = { Cash: 'cash', UPI: 'mobile' };

export default function Home() {
  const plan = useVisitPlan();
  return (
    <>
      <CoverHero
        id="ask"
        title="Your medicines, checked and explained by a pharmacist"
        hindi="सही दवा, सही सलाह।"
        photo="store"
        alt="Medicine boxes on the shelves of a pharmacy store room"
        note={
          <>
            <span>
              <OpenStatus />
            </span>
            <span>
              Pharmacist: <Detail name="pharmacist" />
            </span>
            <span>
              Reg. no. <Detail name="registration" />
            </span>
          </>
        }
        panel={<VisitPlanner plan={plan} />}
      >
        <ul className="points">
          {POINTS.map(p => (
            <li key={p}>
              <Icon name="check" />
              {p}
            </li>
          ))}
        </ul>
      </CoverHero>
      <QuickLinks
        label="Quick links"
        links={[
          ['/prescription', 'doc', 'Prescription guide'],
          ['/medicines#strip', 'pill', 'Read your strip'],
          ['#expiry', 'clock', 'Check an expiry date'],
          ['#visit', 'pin', 'Hours and location'],
        ]}
      />

      <ProductShelf onAsk={plan.askFor} />
      <BpGuide />

      <PhotoSection photo="shelf" alt="Pharmacist taking a medicine box from a shelf">
        <h2>Ask the pharmacist</h2>
        <p className="lead">Pick a topic to see what to have ready when you call or visit.</p>
        <TopicPicker />
        <div className="actions">
          <Link className="btn" to="/contact">
            Contact the store
          </Link>
          <Link className="btn ghost" to="/medicines">
            Medicine guide
          </Link>
        </div>
      </PhotoSection>

      <Steps
        title="What happens when you visit"
        items={[
          {
            icon: 'doc',
            title: 'Show',
            text: 'Hand over the original prescription, or tell us what you need.',
          },
          {
            icon: 'search',
            title: 'Check',
            text: 'The pharmacist reads the name, strength, dose and expiry date.',
          },
          { icon: 'chat', title: 'Explain', text: 'You hear when to take it, with what, and for how long.' },
          {
            icon: 'receipt',
            title: 'Bill',
            text: 'You leave with a printed bill. Keep it with the medicine.',
          },
        ]}
      />

      <ExpiryChecker />
      <StorageScale />

      <Section
        title="Tell us first if any of these apply"
        lead="Some medicines need a different dose, or should be avoided."
      >
        <CardGrid
          className="careful"
          items={[
            {
              icon: 'heart',
              title: 'Pregnant or breastfeeding',
              text: 'Ask before taking anything, even a common tablet or a herbal product.',
            },
            {
              icon: 'child',
              title: 'For a child',
              text: 'Bring the child’s age and weight. Never guess from an adult dose.',
            },
            {
              icon: 'user',
              title: 'Over 60',
              text: 'Bring every strip you use, so we can look for clashes.',
            },
            {
              icon: 'leaf',
              title: 'Allergic to a medicine',
              text: 'Tell us its name and what happened. Keep it written in your phone.',
            },
          ]}
        />
      </Section>

      <section className="h-lic">
        <div>
          <h2>Check who you are buying from</h2>
          <p>
            Every medical store must hold a drug licence and display it where customers can see it. Match
            these details with the licence on our wall.
          </p>
          <Link className="btn ghost" to="/licence">
            Licence and rules
          </Link>
        </div>
        <LicenceCard />
      </section>

      <section className="pay">
        <div>
          <h2>Ways to pay</h2>
          <p>At the counter only. We never ask for payment through this website.</p>
        </div>
        <ul>
          {PAYMENTS.map(p => (
            <li key={p}>
              <Icon name={PAY_ICONS[p] ?? 'card'} />
              {p}
            </li>
          ))}
        </ul>
      </section>

      <Section title="Good habits, in one minute" action={<Link to="/medicines">More on medicines</Link>}>
        <div className="tips">
          {TIPS.map(t => (
            <Link key={t.to} to={t.to}>
              <Photo name={t.photo} alt={t.alt} width={700} height={520} />
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Faq
        title="Before you come"
        items={[
          [
            'Do I need the original prescription?',
            'Yes, for any medicine marked Rx. The pharmacist has to check it before giving the medicine.',
          ],
          [
            'Can you give another brand if mine is out of stock?',
            'Not for a prescription medicine. Your doctor has to write the change.',
          ],
          [
            'Can someone else collect my medicine?',
            'Yes. Send them with your original prescription and tell them about any allergies.',
          ],
          ['Do you sell medicines online?', 'No. This website gives information only.'],
        ]}
      />
      <EmergencyNumbers />
      <VisitSection />
    </>
  );
}
