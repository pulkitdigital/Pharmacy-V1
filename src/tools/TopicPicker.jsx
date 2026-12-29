import { useState } from 'react';
import { TickList } from '../components/Cards.jsx';
import { Chips } from '../components/Panels.jsx';

const TOPICS = {
  'New medicine': [
    'When should I take it, and with what food?',
    'How many days should I take it?',
    'What should I avoid while taking it?',
  ],
  'Missed dose': [
    'Keep the strip in hand and note the time you missed.',
    'Do not take two doses together.',
    'Check the leaflet for its own rule.',
  ],
  'Side effect': [
    'Trouble breathing, a swollen face or fainting: call 112 now.',
    'Otherwise note what you took and when it started.',
    'Ask before taking the next dose.',
  ],
  Storage: [
    'Does it need a fridge?',
    'How long can I use it after opening?',
    'Can I move it out of the strip?',
  ],
  'Other medicines': [
    'Bring every strip you use, including herbal ones.',
    'Mention alcohol, tea and coffee too.',
    'Tell us about kidney or liver problems.',
  ],
};

export default function TopicPicker() {
  const [topic, setTopic] = useState('New medicine');
  return (
    <>
      <Chips
        label="Topics"
        options={Object.keys(TOPICS).map(t => [t, t])}
        value={topic}
        onChange={setTopic}
      />
      <div className="answerbox" aria-live="polite">
        <h3>{topic}</h3>
        <TickList items={TOPICS[topic]} />
      </div>
    </>
  );
}
