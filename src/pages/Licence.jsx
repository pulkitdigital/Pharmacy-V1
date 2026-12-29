import { Link } from 'react-router';
import { CardSection, DarkSection, PhotoSection, Steps, TickList } from '../components/Cards.jsx';
import DataTable from '../components/DataTable.jsx';
import Faq from '../components/Faq.jsx';
import Hero from '../components/Hero.jsx';
import { Icon } from '../components/Icon.jsx';
import { CheckPanel } from '../components/Panels.jsx';
import QuickLinks from '../components/QuickLinks.jsx';
import { LicenceCard } from '../components/Store.jsx';
import VisitSection from '../components/VisitSection.jsx';
import { STORE_NAME } from '../data/store.js';

const BILL_PARTS = [
  'Store name, address and drug licence number',
  'Bill number and today’s date',
  'Batch number and expiry, matching the strip',
  'Quantity you actually received',
  'A price no higher than the M.R.P. on the pack',
];

function SampleBill() {
  return (
    <div className="bill" aria-hidden="true">
      <p className="bhead">
        <b>
          <i>1</i>
          {STORE_NAME}
        </b>
        Drug licence no. and address
      </p>
      <p>
        <span>
          <i>2</i>Bill no. 0001
        </span>
        <span>12/01/2027</span>
      </p>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>
              <i>3</i>Batch
            </th>
            <th>Exp.</th>
            <th>
              <i>4</i>Qty
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Medicine name</td>
            <td>AB1234</td>
            <td>05/28</td>
            <td>10</td>
          </tr>
        </tbody>
      </table>
      <p>
        <span>
          <i>5</i>Total, taxes included
        </span>
        <span>₹ 00.00</span>
      </p>
      <p className="bsign">Pharmacist’s signature</p>
    </div>
  );
}

export default function Licence() {
  return (
    <>
      <Hero
        badge={
          <>
            <Icon name="shield" />
            Licensed Chemists and Druggists
          </>
        }
        title="Licence and rules, in plain words"
        lead="Medical stores in Uttar Pradesh are licensed and inspected by the state’s Food Safety and Drug Administration (FSDA), under the Drugs and Cosmetics Act, 1940 and the Drugs Rules, 1945."
        aside={
          <div className="certside">
            <LicenceCard />
          </div>
        }
      >
        <CheckPanel
          title="Standing in a medical store? Tick what you can see."
          items={[
            'Drug licence on display',
            'Pharmacist’s name and registration',
            'PvPI side effect helpline',
            'Printed bill offered',
          ]}
          start="Ask at the counter if you cannot find one."
          done="All four are there. These are good signs."
        />
      </Hero>
      <QuickLinks
        links={[
          ['#rules', 'doc', 'The rules'],
          ['#words', 'search', 'Words on a licence'],
          ['#bill', 'check', 'Check your bill'],
          ['#complaint', 'chat', 'Make a complaint'],
        ]}
      />

      <DataTable
        id="rules"
        title="What the rules mean for you"
        columns={['Rule', 'What you should see at any medical store']}
        rows={[
          [
            'Licence conditions, Forms 20 and 21',
            'The drug licence is on display where the public can see it.',
          ],
          [
            'Rule 65(2)',
            'A registered pharmacist gives, or personally supervises, every prescription medicine.',
          ],
          ['Rule 65(9)', 'Schedule H and X medicines are sold only on a registered doctor’s prescription.'],
          ['Rule 65(11-A)', 'The medicine on your prescription is not replaced with another.'],
          [
            'Rule 65(15)',
            'The board says “Chemists and Druggists”, or “Pharmacy” only where medicines are also compounded.',
          ],
          ['Rule 65(17)', 'Nothing is sold after its expiry date.'],
        ]}
      />

      <PhotoSection photo="aisle" alt="Inside a pharmacy">
        <h2>Look for these on the wall</h2>
        <TickList
          items={[
            'Drug licence, in a place you can see',
            'Pharmacist’s name and registration certificate',
            'PvPI QR code and helpline for side effects',
            'Board with the store’s name and “Chemists and Druggists”',
          ]}
        />
      </PhotoSection>

      <CardSection
        id="words"
        title="Words on a licence"
        items={[
          {
            icon: 'doc',
            title: 'Form 20',
            text: 'Retail licence for drugs outside Schedules C, C(1) and X.',
          },
          {
            icon: 'flask',
            title: 'Form 21',
            text: 'Retail licence for Schedule C and C(1) drugs, such as vaccines and insulin.',
          },
          { icon: 'lock', title: 'Form 20F', text: 'Separate retail licence needed for Schedule X drugs.' },
          {
            icon: 'search',
            title: 'Form 35',
            text: 'Inspection book, where a Drugs Inspector records findings.',
          },
        ]}
      />

      <section className="band tint billwrap" id="bill">
        <SampleBill />
        <div>
          <h2>What to look for on your bill</h2>
          <ol className="need">
            {BILL_PARTS.map(part => (
              <li key={part}>{part}</li>
            ))}
          </ol>
          <p className="small">The bill shown is an example.</p>
        </div>
      </section>

      <DarkSection
        title="What you will not see on this website"
        items={[
          {
            icon: 'ban',
            title: 'Cures and guarantees',
            text: 'The Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 bars advertising medicines as treatment for a list of conditions, and bars misleading claims.',
          },
          {
            icon: 'tag',
            title: 'Offers on prescription medicines',
            text: 'We do not promote Schedule H, H1 or X medicines by name, price or discount.',
          },
          {
            icon: 'card',
            title: 'Online sale',
            text: 'This website takes no orders and collects no prescriptions.',
          },
        ]}
      />

      <CardSection
        tone="warm"
        title="Signs of a doubtful medicine"
        lead="Do not take it. Show it to us or to the Drugs Inspector."
        items={[
          {
            icon: 'eye',
            title: 'The print looks wrong',
            text: 'Spelling mistakes, blurred text or a missing batch number.',
          },
          {
            icon: 'alert',
            title: 'The seal is broken',
            text: 'A loose cap, torn foil or glue marks on the box.',
          },
          {
            icon: 'pill',
            title: 'It looks different',
            text: 'New colour, shape, smell or taste compared with your last strip.',
          },
          {
            icon: 'tag',
            title: 'The price is too good',
            text: 'A very low price with no bill is a reason to walk away.',
          },
        ]}
      />

      <Steps
        id="complaint"
        title="If you have a complaint about a medicine"
        items={[
          { icon: 'alert', title: 'Stop', text: 'Do not use it. If you feel unwell, see a doctor.' },
          { icon: 'box', title: 'Keep', text: 'Save the medicine, the pack and the bill.' },
          { icon: 'chat', title: 'Tell us', text: 'Bring them in. We check the batch and the supplier.' },
          {
            icon: 'flag',
            title: 'Report',
            text: 'You can also go to the Drugs Inspector for your district at the FSDA, Uttar Pradesh.',
          },
        ]}
      />

      <section className="band tint two">
        <div className="card">
          <h2>Read the law</h2>
          <p>
            <a href="https://cdsco.gov.in/opencms/en/Acts-and-rules/Drugs-Rules/">
              Drugs Rules, on the CDSCO website
            </a>
          </p>
          <p>
            <a href="https://www.indiacode.nic.in/handle/123456789/1412">
              Drugs and Magic Remedies Act, 1954, on India Code
            </a>
          </p>
        </div>
        <div className="card">
          <h2>About this page</h2>
          <p>This is a plain summary, not legal advice. The official text always applies.</p>
          <Link className="btn ghost" to="/contact">
            Contact us
          </Link>
        </div>
      </section>

      <Faq
        title="Licence questions"
        items={[
          [
            'How do I check a store’s licence?',
            'Ask to see it. It should be on display, with the store’s name and address matching the board outside.',
          ],
          [
            'Can a store sell without a pharmacist?',
            'Prescription medicines must be given by, or under the personal supervision of, a registered pharmacist.',
          ],
          [
            'Why does the board say “Chemists and Druggists”?',
            'The rules keep the word “Pharmacy” for stores that also compound medicines from prescriptions.',
          ],
        ]}
      />
      <VisitSection />
    </>
  );
}
