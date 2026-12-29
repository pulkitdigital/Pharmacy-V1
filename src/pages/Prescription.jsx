import { CardSection, DarkSection, PhotoSection, Steps, TickList } from '../components/Cards.jsx';
import DataTable from '../components/DataTable.jsx';
import Faq from '../components/Faq.jsx';
import Hero from '../components/Hero.jsx';
import { CheckPanel } from '../components/Panels.jsx';
import QuickLinks from '../components/QuickLinks.jsx';
import VisitSection from '../components/VisitSection.jsx';
import RefillStrip from '../tools/RefillStrip.jsx';

const NEEDED = [
  ['Date', 'The day the doctor wrote it.'],
  ['Patient’s name and address', 'The person who will take the medicine.'],
  ['Medicine and dose', 'Name, strength, and how much to take.'],
  ['Total quantity', 'How many tablets or how much liquid to give.'],
  ['Doctor’s signature', 'Signed by a registered medical practitioner.'],
];
const SHORT_FORMS = [
  ['OD', 'Once a day'],
  ['BD', 'Twice a day'],
  ['TDS', 'Three times a day'],
  ['QID', 'Four times a day'],
  ['HS', 'At bedtime'],
  ['SOS', 'Only when needed'],
  ['AC', 'Before food'],
  ['PC', 'After food'],
  ['STAT', 'Right away'],
  ['1-0-1', 'Morning and night'],
];

function SampleSlip() {
  return (
    <div className="slip" aria-hidden="true">
      <p className="dr">
        <b>Dr. Full Name</b>Qualification, registration number
        <br />
        Clinic address
      </p>
      <p className="line">
        <i>1</i>Date: 12 / 01 / 2027
      </p>
      <p className="line">
        <i>2</i>Patient: Full name, address
      </p>
      <p className="rxl">Rx</p>
      <p className="line">
        <i>3</i>
        <span>
          Medicine name, strength
          <br />1 tablet, twice a day, after food
        </span>
      </p>
      <p className="line">
        <i>4</i>Total: 10 tablets
      </p>
      <p className="sign">
        <i>5</i>
        <span>Signature</span>
      </p>
    </div>
  );
}

export default function Prescription() {
  return (
    <>
      <Hero
        title="Bring a prescription we can read"
        hindi="डॉक्टर का पर्चा साथ लाएँ।"
        lead="Check yours here before you travel. These are the details the Drugs Rules, 1945 ask for."
        photo="stock"
        alt="Pharmacist checking a medicine box beside the shelves"
        icon="doc"
        caption="Every prescription is read before a medicine leaves the shelf"
      >
        <CheckPanel
          title="What can you see on it?"
          items={[
            'Date',
            'Patient’s name and address',
            'Medicine name and dose',
            'Total quantity',
            'Doctor’s signature',
          ]}
          start="Tick each one you can find."
          done="Looks complete. Bring the original with you."
        />
      </Hero>
      <QuickLinks
        links={[
          ['#slip', 'doc', 'See an example'],
          ['#codes', 'search', 'Doctor short forms'],
          ['#refill', 'clock', 'When to refill'],
          ['#cannot', 'shield', 'What we cannot do'],
        ]}
      />

      <section className="band slipwrap" id="slip">
        <SampleSlip />
        <div>
          <h2>What a complete one looks like</h2>
          <ol className="need">
            {NEEDED.map(([part, text]) => (
              <li key={part}>
                <strong>{part}</strong>
                {text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Steps
        title="From paper to medicine"
        items={[
          { icon: 'doc', title: 'Read', text: 'We check the date, the patient and the doctor’s signature.' },
          {
            icon: 'search',
            title: 'Match',
            text: 'The strip is compared with the name, strength and quantity written.',
          },
          { icon: 'chat', title: 'Explain', text: 'You hear the dose, the timing and what to watch for.' },
          {
            icon: 'receipt',
            title: 'Record',
            text: 'The sale is noted and you get your bill and prescription back.',
          },
        ]}
      />

      <section className="codes" id="codes">
        <h2>What did the doctor write?</h2>
        <p>Common short forms on Indian prescriptions.</p>
        <ul>
          {SHORT_FORMS.map(([code, meaning]) => (
            <li key={code}>
              <b>{code}</b>
              {meaning}
            </li>
          ))}
        </ul>
        <p>If you are not sure, ask us or your doctor. Never guess a dose.</p>
      </section>

      <RefillStrip />

      <DarkSection
        id="cannot"
        title="What we cannot do, even if you ask"
        items={[
          {
            icon: 'pill',
            title: 'Sell without a prescription',
            text: 'Schedule H, H1 and X medicines need one every time.',
          },
          {
            icon: 'swap',
            title: 'Swap the medicine',
            text: 'If yours is not in stock, we cannot give another in its place. Your doctor has to write the change.',
          },
          {
            icon: 'repeat',
            title: 'Repeat it again and again',
            text: 'A Schedule H or X prescription can be used once, unless the doctor has written that it may be repeated.',
          },
        ]}
      />

      <DataTable
        tone="tint"
        title="If something is missing"
        lead="What usually fixes it, so you do not make a second trip."
        columns={['Problem', 'What to do']}
        rows={[
          ['No date or signature', 'Go back to the clinic. We cannot fill these in for the doctor.'],
          ['Handwriting is unclear', 'Ask the clinic to print the medicine name in capital letters.'],
          ['No quantity written', 'Ask the doctor to add the number of days or tablets.'],
          ['Prescription is torn or wet', 'Ask for a fresh copy. Do not write over it yourself.'],
          ['Medicine is out of stock', 'Ask us when it is due, or ask the doctor to write another.'],
        ]}
      />

      <CardSection
        title="Collecting for someone else"
        lead="You can, with a little preparation."
        items={[
          {
            icon: 'user',
            title: 'An older parent',
            text: 'Bring every strip they use now, so we can look for clashes.',
          },
          {
            icon: 'child',
            title: 'A child',
            text: 'Bring the child’s age and weight. Ask for a measuring spoon or syringe.',
          },
          {
            icon: 'users',
            title: 'A neighbour or friend',
            text: 'Bring the original prescription and their phone number.',
          },
        ]}
      />

      <PhotoSection flip photo="counter" alt="Customer and pharmacist discussing a medicine">
        <h2>Before you leave the clinic</h2>
        <TickList
          items={[
            'Ask what each medicine is for.',
            'Ask how many days to take it.',
            'Tell the doctor about allergies and other medicines.',
            'Check that your name, the date and the signature are there.',
            'Ask if the prescription can be repeated.',
          ]}
        />
      </PhotoSection>

      <Faq
        title="Prescription questions"
        items={[
          [
            'Is a prescription from another city valid?',
            'Yes, if it is written, signed and dated by a registered medical practitioner and has all the details above.',
          ],
          [
            'Can I use an old prescription?',
            'It depends on the medicine and what the doctor wrote. Show it to the pharmacist. You may need a new one.',
          ],
          [
            'Will you keep my prescription?',
            'You usually get it back after we note the sale on it. For Schedule X medicines, the store keeps one copy for two years.',
          ],
          [
            'Can I show it on my phone?',
            'Please bring the original. The pharmacist has to check it, and may need to mark it.',
          ],
        ]}
      />
      <VisitSection />
    </>
  );
}
