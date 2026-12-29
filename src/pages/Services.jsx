import { CardSection, PhotoCard, Steps, TickList } from '../components/Cards.jsx';
import DataTable from '../components/DataTable.jsx';
import Faq from '../components/Faq.jsx';
import Hero from '../components/Hero.jsx';
import { ChoicePanel } from '../components/Panels.jsx';
import Photo from '../components/Photo.jsx';
import QuickLinks from '../components/QuickLinks.jsx';
import Section from '../components/Section.jsx';
import VisitSection from '../components/VisitSection.jsx';
import BpGuide from '../infographics/BpGuide.jsx';
import FirstAidChecklist from '../tools/FirstAidChecklist.jsx';

const NEEDS = [
  {
    label: 'A prescription',
    title: 'Bring the original',
    text: 'Our pharmacist checks the name, strength, dose and quantity.',
    to: '/prescription',
    link: 'Check your prescription',
  },
  {
    label: 'Advice',
    title: 'Ask the pharmacist',
    text: 'Good for timing, missed doses and mixing medicines. Bring every strip you use.',
    to: '/medicines',
    link: 'Open the medicine guide',
  },
  {
    label: 'A device',
    title: 'Come for a demo',
    text: 'We take a reading together before you decide.',
    to: '#devices',
    link: 'Compare devices',
  },
  {
    label: 'A small wound',
    title: 'Clean it, then cover it',
    text: 'We have dressings for small cuts. Deep cuts, burns and bites need a doctor.',
    to: '#aidbox',
    link: 'First aid checklist',
  },
];

/* Search links point to s1, s2 and so on, in this order */
const SERVICES = [
  {
    photo: 'strips',
    alt: 'Strips of tablets',
    title: 'Prescription medicines',
    text: 'The pharmacist checks the name, strength, dose and quantity before handing anything over.',
    points: [
      'Original prescription needed',
      'Dose written on the pack if you ask',
      'Refrigerated medicines kept cold',
    ],
  },
  {
    photo: 'counter',
    alt: 'Pharmacist talking with a customer',
    title: 'Pharmacist guidance',
    text: 'Ask how and when to take your medicine. For a diagnosis or a change in treatment, see your doctor.',
    points: ['Food and timing', 'Missed doses', 'Medicines that should not be mixed'],
  },
  {
    photo: 'oxi',
    alt: 'Pulse oximeter on a fingertip',
    title: 'Home health devices',
    text: 'Thermometers, blood pressure monitors, glucose meters and pulse oximeters.',
    points: ['Demonstration at the counter', 'Batteries and test strips', 'Help reading the manual'],
  },
  {
    photo: 'aid',
    alt: 'Bandage being applied to a finger',
    title: 'First aid and wound care',
    text: 'Dressings, crepe bandages, adhesive strips and antiseptics.',
    points: ['Help filling a first aid box', 'For small wounds only', 'Deep cuts and bites need a doctor'],
  },
  {
    photo: 'cream',
    alt: 'Cream tube on a pale surface',
    title: 'Skin, baby and personal care',
    text: 'Everyday creams, sunscreen, baby care and hygiene products.',
    points: ['Ask about ingredients if you have allergies', 'Sealed packs only', 'Patch test new creams'],
  },
  {
    photo: 'organiser',
    alt: 'Pill organiser with capsules',
    title: 'Help staying on track',
    text: 'For people who take several medicines, or care for someone who does.',
    points: ['Weekly pill organisers', 'A written medicine list', 'Refill dates worked out with you'],
  },
];

const SHELF = [
  ['thermo', 'Thermometers'],
  ['bp', 'BP monitors'],
  ['oxi', 'Pulse oximeters'],
  ['gluco', 'Glucose meters'],
  ['gauze', 'Gauze and dressings'],
  ['crepe', 'Crepe bandages'],
  ['masks', 'Face masks'],
  ['gel', 'Hand sanitiser'],
  ['sun', 'Sunscreen'],
  ['moist', 'Moisturisers'],
  ['vit', 'Vitamins'],
  ['tube', 'Antiseptic creams'],
];

export default function Services() {
  return (
    <>
      <Hero
        title="What we do at the store"
        lead="Everything happens in person, at the counter. Nothing is sold through this website."
        photo="bp"
        alt="Blood pressure monitor with cuff"
        icon="chat"
        caption="We show you how a device works before you take it home"
      >
        <ChoicePanel name="service" legend="What do you need help with?" options={NEEDS} />
      </Hero>
      <QuickLinks
        links={[
          ['#all', 'pill', 'All services'],
          ['#devices', 'search', 'Compare devices'],
          ['#aidbox', 'check', 'First aid checklist'],
          ['/#ask', 'chat', 'Ask about stock'],
        ]}
      />

      <Section id="all" title="Our services">
        <div className="goods n3">
          {SERVICES.map(({ points, ...service }, i) => (
            <PhotoCard key={service.title} id={`s${i + 1}`} {...service}>
              <TickList items={points} />
            </PhotoCard>
          ))}
        </div>
      </Section>

      <Steps
        title="How a device demo works"
        items={[
          { icon: 'search', title: 'Pick', text: 'Tell us who it is for. We show you two or three options.' },
          { icon: 'check', title: 'Try', text: 'We take one reading together, on the demo unit.' },
          { icon: 'shield', title: 'Practise', text: 'You take the next reading yourself while we watch.' },
          {
            icon: 'out',
            title: 'Leave',
            text: 'You go home with the bill, the warranty card and spare batteries.',
          },
        ]}
      />

      <DataTable
        id="devices"
        tone="tint"
        title="Which device do you need?"
        lead="What each one reads, and what to check before you buy."
        columns={['Device', 'What it reads', 'Check before buying', 'For a good reading']}
        note={<p className="small">A home reading is not a diagnosis. Show your readings to a doctor.</p>}
        rows={[
          [
            'Digital thermometer',
            'Body temperature',
            'Clear display and a replaceable battery',
            'Clean the tip before and after use',
          ],
          [
            'Blood pressure monitor',
            'Upper and lower pressure, and pulse',
            'Upper-arm cuff in your arm size',
            'Sit quietly for five minutes first',
          ],
          [
            'Pulse oximeter',
            'Oxygen level and pulse',
            'Snug clip and a bright display',
            'Warm hands, no nail polish',
          ],
          [
            'Glucose meter',
            'Sugar in a drop of blood',
            'Test strips that are easy to find',
            'Wash and dry your hands first',
          ],
        ]}
      />

      <BpGuide id="bp" />

      <Section title="Also on our shelves">
        <ul className="shelf">
          {SHELF.map(([photo, name]) => (
            <li key={name}>
              <Photo name={photo} alt="" width={400} height={400} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
        <p className="small">Stock changes through the week. Call before you travel.</p>
      </Section>

      <FirstAidChecklist />

      <CardSection
        tone="warm"
        title="Go to a doctor or hospital instead"
        lead="We cannot treat these at the counter."
        items={[
          {
            icon: 'drop',
            title: 'A deep or dirty wound',
            text: 'Also any cut that keeps bleeding after ten minutes of firm pressure.',
          },
          {
            icon: 'alert',
            title: 'An animal bite',
            text: 'Wash it with soap and running water for 15 minutes, then go at once.',
          },
          {
            icon: 'pulse',
            title: 'Chest pain or trouble breathing',
            text: 'Call 112 or 108. Do not wait to see if it passes.',
          },
          {
            icon: 'flask',
            title: 'A swallowed poison',
            text: 'Take the packet with you to the hospital. Do not force vomiting.',
          },
        ]}
      />

      <Faq
        title="About our services"
        items={[
          [
            'Can I try a device before buying?',
            'We show you how it works at the counter. For hygiene, some items cannot be opened or returned.',
          ],
          [
            'Do you check blood pressure or sugar?',
            'We help you use your own monitor. For testing and advice on results, see a doctor or a laboratory.',
          ],
          [
            'Can you order something you do not have?',
            'Often, yes. Bring the prescription or the empty strip and we will tell you when to expect it.',
          ],
        ]}
      />
      <VisitSection />
    </>
  );
}
