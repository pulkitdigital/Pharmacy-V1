import { Link } from 'react-router';
import { CardSection, DarkSection, PhotoSection } from '../components/Cards.jsx';
import DataTable from '../components/DataTable.jsx';
import EmergencyNumbers from '../components/EmergencyNumbers.jsx';
import Faq from '../components/Faq.jsx';
import Hero from '../components/Hero.jsx';
import QuickLinks from '../components/QuickLinks.jsx';
import { Detail, FactList, HolidayTable, HoursCard, MapButton, SampleNote } from '../components/Store.jsx';

const facts = list => list.map(([label, name]) => [label, <Detail name={name} />]);

export default function Contact() {
  return (
    <>
      <Hero
        title="Contact and hours"
        lead="Call, message or walk in. For anything about a dose, ask for the pharmacist."
        photo="night"
        alt="Lit pharmacy counter seen from the street"
        icon="pin"
        caption={<Detail name="landmark" />}
      >
        <div className="panel">
          <FactList
            oneColumn
            facts={facts([
              ['Address', 'address'],
              ['Phone', 'phone'],
              ['WhatsApp', 'whatsapp'],
              ['Email', 'email'],
            ])}
          />
          <div className="actions">
            <MapButton />
            <Link className="btn ghost" to="/#ask">
              Ask about stock
            </Link>
          </div>
        </div>
      </Hero>
      <QuickLinks
        links={[
          ['#hours', 'clock', 'Opening hours'],
          ['#finding', 'pin', 'Finding us'],
          ['#how', 'phone', 'Best way to reach us'],
          ['#questions', 'chat', 'Common questions'],
        ]}
      />

      <section className="h-visit" id="hours">
        <HoursCard />
        <div className="card">
          <h2>Holiday hours</h2>
          <HolidayTable />
          <p className="small">Call before you travel on a festival day.</p>
          <SampleNote />
        </div>
      </section>

      <PhotoSection id="finding" photo="shelf" alt="Pharmacist at the medicine shelves">
        <h2>Finding us</h2>
        <FactList
          oneColumn
          facts={facts([
            ['Landmark', 'landmark'],
            ['Parking', 'parking'],
            ['Quiet hours', 'quiet'],
            ['Entrance', 'access'],
          ])}
        />
        <SampleNote />
      </PhotoSection>

      <DataTable
        id="how"
        title="Best way to reach us"
        lead="Pick the one that gets you an answer fastest."
        columns={['You want to', 'Best way', 'Keep ready']}
        rows={[
          ['Check if an item is in stock', 'WhatsApp or call', 'Name and strength from the strip'],
          ['Ask about a dose', 'Call, and ask for the pharmacist', 'Every medicine you take'],
          ['Collect a prescription medicine', 'Walk in', 'The original prescription'],
          ['Report a wrong or damaged item', 'Walk in', 'The medicine, the pack and the bill'],
          ['Send a business enquiry', 'Email', 'Your company name and phone number'],
        ]}
      />

      <DarkSection
        title="Before you call"
        items={[
          {
            icon: 'box',
            title: 'To check stock',
            text: 'Read out the name and strength from the strip or prescription.',
          },
          {
            icon: 'chat',
            title: 'To ask about a dose',
            text: 'Tell the pharmacist about allergies and pregnancy too.',
          },
          {
            icon: 'receipt',
            title: 'About a past purchase',
            text: 'Have the bill number and the batch number ready.',
          },
        ]}
      />

      <CardSection
        title="For your safety"
        lead="If someone contacts you in our name, remember this."
        items={[
          {
            icon: 'lock',
            title: 'We never ask for an OTP',
            text: 'Or your card PIN, on the phone or on WhatsApp.',
          },
          {
            icon: 'card',
            title: 'We take payment at the counter',
            text: 'We do not send payment links from this website.',
          },
          {
            icon: 'ban',
            title: 'We do not prescribe by phone',
            text: 'For a diagnosis or a new medicine, see a doctor.',
          },
        ]}
      />

      <Faq
        id="questions"
        title="Common questions"
        items={[
          [
            'Can I order medicines on this website?',
            'No. Please visit the store. You can call first to ask whether an item is in stock.',
          ],
          [
            'Can I show a prescription on my phone?',
            'Please bring the original. The pharmacist has to check it, and may need to mark it when giving the medicine.',
          ],
          [
            'Can the pharmacist tell me which medicine to take?',
            'The pharmacist can explain medicines and suggest basic over-the-counter care. For a diagnosis or a prescription medicine, see a doctor.',
          ],
          ['When is it least crowded?', <Detail name="quiet" />],
          [
            'What should I do in an emergency?',
            'Call 112 or go to the nearest hospital. Do not wait for the store to open.',
          ],
        ]}
      />
      <EmergencyNumbers />
    </>
  );
}
