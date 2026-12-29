import { Link } from 'react-router';
import { CardGrid, CardSection, PhotoSection, TickList } from '../components/Cards.jsx';
import DataTable from '../components/DataTable.jsx';
import Faq from '../components/Faq.jsx';
import Hero from '../components/Hero.jsx';
import { ChoicePanel } from '../components/Panels.jsx';
import QuickLinks from '../components/QuickLinks.jsx';
import Section from '../components/Section.jsx';
import VisitSection from '../components/VisitSection.jsx';
import MedicineList from '../tools/MedicineList.jsx';

const MARKS = [
  {
    label: 'Rx',
    title: 'Prescription needed',
    text: 'Rx means it is sold only on a registered doctor’s prescription.',
    to: '#schedules',
    link: 'See all schedules',
  },
  {
    label: 'XRx',
    title: 'Two copies needed',
    text: 'XRx marks a Schedule X medicine. The store keeps one copy of your prescription for two years.',
    to: '#schedules',
    link: 'See all schedules',
  },
  {
    label: 'A red line',
    title: 'Only if a doctor prescribed it',
    text: 'The red line is a warning used on prescription medicines such as antibiotics. Do not start one yourself.',
    to: '#schedules',
    link: 'See all schedules',
  },
  {
    label: 'None of these',
    title: 'Still read the label',
    text: 'It may be sold without a prescription. Check the dose, and tell us what else you take.',
    to: '#strip',
    link: 'How to read a strip',
  },
];
const STRIP_PARTS = [
  ['Name and strength', 'Match both with your prescription. 250 mg and 500 mg are not the same dose.'],
  ['Rx mark', 'You need a doctor’s prescription for it.'],
  ['Batch number', 'Identifies the lot it was made in. Useful if a batch is recalled.'],
  [
    'Expiry date',
    <>
      Do not use it after this date, even if it looks fine. <Link to="/#expiry">Check a date</Link>
    </>,
  ],
  ['M.R.P.', 'The most you can be charged, with taxes included.'],
];
const SCHEDULES = [
  {
    mark: 'No Rx',
    tone: 'plain',
    title: 'Over the counter',
    text: 'Sold without a prescription. Read the label, and ask if you take anything else.',
  },
  { mark: 'Rx', title: 'Schedule H', text: 'Sold only on a registered doctor’s prescription.' },
  {
    mark: 'Rx',
    tone: 'red',
    title: 'Schedule H1',
    text: 'Prescription needed. The store also records the sale in a separate register.',
  },
  {
    mark: 'XRx',
    tone: 'red',
    title: 'Schedule X',
    text: 'Two copies of the prescription are needed. The store keeps one for two years.',
  },
];
const TIMES = [
  ['Empty stomach', 'About 1 hour before food, or 2 hours after.'],
  ['Before food', 'Around 30 minutes before you eat.'],
  ['With food', 'During the meal, or straight after it.'],
  ['After food', 'Within about 30 minutes of finishing.'],
  ['At bedtime', 'Just before you sleep, with water.'],
];

function SampleStrip() {
  return (
    <div className="foil" aria-hidden="true">
      <p className="rx">Rx</p>
      <p className="fname">
        Medicine Name Tablets IP<b>500 mg</b>
      </p>
      <p className="fwarn">
        Schedule H prescription drug. Caution: not to be sold by retail without the prescription of a
        registered medical practitioner.
      </p>
      <dl>
        {[
          ['B. No.', 'AB1234'],
          ['MFD.', '06/2026'],
          ['EXP.', '05/2028'],
          ['M.R.P.', 'incl. of all taxes'],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Medicines() {
  return (
    <>
      <Hero
        title="Know your medicine"
        hindi="अपनी दवा को जानें।"
        lead="Two minutes with the back of the strip can prevent a serious mistake."
        photo="strips"
        alt="Strips of tablets and capsules"
        icon="pill"
        caption="Keep tablets in their strip until you take them"
      >
        <ChoicePanel name="mark" legend="What do you see on your strip?" options={MARKS} />
      </Hero>
      <QuickLinks
        links={[
          ['#strip', 'doc', 'Read a strip'],
          ['#times', 'clock', 'Before or after food'],
          ['#chart', 'check', 'Make a medicine list'],
          ['#unwell', 'phone', 'Side effects'],
        ]}
      />

      <Section id="strip" title="How to read a strip">
        <div className="read">
          <SampleStrip />
          <dl className="keys">
            {STRIP_PARTS.map(([part, meaning]) => (
              <div key={part}>
                <dt>{part}</dt>
                <dd>{meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="small">The strip above is an example, not a real product.</p>
      </Section>

      <section className="sched" id="schedules">
        <h2>Which medicines need a prescription?</h2>
        <div>
          {SCHEDULES.map(s => (
            <article key={s.title}>
              <p className={`mark ${s.tone ?? ''}`}>{s.mark}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Section title="What does “before food” really mean?">
        <div className="times" id="times">
          {TIMES.map(([when, text], i) => (
            <article key={when}>
              <b>{when}</b>
              <p>{text}</p>
              <i className={`p${i + 1}`} />
            </article>
          ))}
        </div>
        <p className="small">
          General guide only. If your doctor or the label says something different, follow that.
        </p>
      </Section>

      <PhotoSection photo="organiser" alt="Pill organiser with capsules in each compartment">
        <h2 id="missed">Missed a dose?</h2>
        <TickList
          items={[
            'Check the leaflet in the pack first. Many medicines have their own rule.',
            'Never take two doses together to catch up.',
            'If it is nearly time for the next one, ask before taking the missed dose.',
            'For insulin, blood thinners, seizure medicines or birth control pills, call your doctor or pharmacist.',
          ]}
        />
      </PhotoSection>

      <MedicineList />

      <DataTable
        id="opened"
        tone="tint"
        title="How long can you use it after opening?"
        lead="The printed expiry date is for a sealed pack. Once opened, many medicines last a shorter time."
        columns={['Type', 'Usual time after opening', 'What to do']}
        note={<p className="small">The label on your pack always comes first.</p>}
        rows={[
          ['Tablets in a strip', 'Until the printed expiry date', 'Do not cut or empty the strip early'],
          ['Eye drops', 'Often about 4 weeks', 'Write the opening date on the bottle'],
          [
            'Antibiotic syrup mixed with water',
            'Usually 7 to 14 days',
            'Ask if it needs the fridge, and shake before use',
          ],
          ['Other syrups', 'Varies', 'Look for “use within” on the label'],
          [
            'Creams and ointments',
            'Look for the open-jar symbol',
            'Throw it away if the smell or colour changes',
          ],
        ]}
      />

      <CardSection
        title="What can clash with a medicine"
        lead="Ask us before combining these with anything you take regularly."
        items={[
          {
            icon: 'glass',
            title: 'Alcohol',
            text: 'Can make you much sleepier, and strains the liver with some painkillers.',
          },
          {
            icon: 'milk',
            title: 'Milk and antacids',
            text: 'Can stop some antibiotics from being absorbed. Leave a gap.',
          },
          {
            icon: 'cup',
            title: 'Tea and coffee',
            text: 'Reduce how much iron your body takes in from a tablet.',
          },
          {
            icon: 'pill',
            title: 'Two cold remedies',
            text: 'They may contain the same painkiller, so you take double without knowing.',
          },
        ]}
      />

      <Section tone="tint" title="Heard this before?">
        <CardGrid
          className="myth"
          items={[
            {
              icon: 'close',
              title: '“An antibiotic will clear my cold faster.”',
              text: 'Colds are caused by viruses. Antibiotics work only on bacteria.',
            },
            {
              icon: 'close',
              title: '“I feel better, so I can stop.”',
              text: 'Ask your doctor first. Some courses must be finished, and some medicines must be stopped slowly.',
            },
            {
              icon: 'close',
              title: '“Herbal means no side effects.”',
              text: 'Herbal products can react with other medicines. Tell us if you take any.',
            },
            {
              icon: 'close',
              title: '“A stronger tablet works better.”',
              text: 'The right strength is the one prescribed for you. More can be harmful.',
            },
          ]}
        />
      </Section>

      <section className="band two">
        <div>
          <h2>Safe at home</h2>
          <TickList
            items={[
              'Keep medicines in their original strip or bottle.',
              'Store them cool and dry, not in the bathroom or kitchen.',
              'Keep them locked away from children.',
              'Do not share your medicine, even for the same symptoms.',
              'Ask us how to throw away what you no longer need.',
            ]}
          />
        </div>
        <div className="alert" id="unwell">
          <h2>Felt unwell after a medicine?</h2>
          <p>
            For swelling of the face, trouble breathing or fainting, call <a href="tel:112">112</a> now.
          </p>
          <p>
            For any other unexpected reaction, speak to your doctor. You can also report it to India’s drug
            safety programme, PvPI, on <a href="tel:18001803024">1800-180-3024</a> (toll-free).
          </p>
        </div>
      </section>

      <Faq
        title="Medicine questions"
        items={[
          [
            'Can I break a tablet in half?',
            'Only if it has a line across it and your pharmacist says it is fine. Some tablets are made to release slowly and must be swallowed whole.',
          ],
          [
            'Is a generic medicine different?',
            'It has the same active ingredient, but we cannot swap a prescribed medicine ourselves. Ask your doctor to write it.',
          ],
          [
            'Can I take tablets without water?',
            'Take them with a full glass of water, sitting or standing. A dry tablet can stick in the throat.',
          ],
        ]}
      />
      <VisitSection />
    </>
  );
}
