import { useState } from 'react';
import { TickList } from '../components/Cards.jsx';
import { RadioGroup } from '../components/Panels.jsx';
import { LINKS } from '../utils/links.js';
import { DETAILS, SAMPLE } from '../data/store.js';

const BRING = {
  rx: [
    'Original prescription, signed and dated',
    'Names of other medicines you take',
    'Any allergy you know about',
  ],
  other: [
    'Their original prescription, with name and address',
    'Their age, allergies and other medicines',
    'Their phone number, in case we have a question',
  ],
  device: [
    'No prescription needed',
    'The old device or cuff, if you are replacing one',
    'Your questions about how to use it',
  ],
};
const NEEDS = [
  ['rx', 'My prescription'],
  ['other', 'Someone else’s'],
  ['device', 'Device or first aid'],
];
const TABS = [
  ['bring', 'What to bring'],
  ['stock', 'Ask about stock'],
];

export default function VisitPlanner({ plan }) {
  const { tab, setTab, item, setItem, reply, setReply, input } = plan;
  const [need, setNeed] = useState('rx'),
    [when, setWhen] = useState('today');

  const arrows = e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const next = tab === 'bring' ? 'stock' : 'bring';
    setTab(next);
    document.getElementById('tab-' + next).focus();
  };
  const ask = e => {
    e.preventDefault();
    const text = `Hello, is "${item.trim()}" in stock? I can visit ${when}.`;
    const live = !SAMPLE && DETAILS.whatsapp;
    setReply(
      live
        ? `WhatsApp is opening with: ${text}`
        : `Your message: ${text} (Not sent. This page still has a sample number.)`,
    );
    if (live)
      window.open(
        LINKS.whatsapp(DETAILS.whatsapp) + '?text=' + encodeURIComponent(text),
        '_blank',
        'noopener',
      );
  };

  return (
    <div className="panel">
      <div className="tabs" role="tablist" aria-label="Plan your visit" onKeyDown={arrows}>
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={'tab-' + id}
            aria-controls={'p-' + id}
            aria-selected={tab === id}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="p-bring" aria-labelledby="tab-bring" hidden={tab !== 'bring'}>
        <RadioGroup
          legend="What are you coming for?"
          name="need"
          options={NEEDS}
          value={need}
          onChange={setNeed}
        />
        <TickList id="bring" aria-live="polite" items={BRING[need]} />
      </div>
      <form role="tabpanel" id="p-stock" aria-labelledby="tab-stock" hidden={tab !== 'stock'} onSubmit={ask}>
        <div className="two-in">
          <label>
            Item name and strength
            <input
              ref={input}
              type="text"
              required
              maxLength={80}
              placeholder="As written on the pack"
              value={item}
              onChange={e => setItem(e.target.value)}
            />
          </label>
          <label>
            When will you come?
            <select value={when} onChange={e => setWhen(e.target.value)}>
              <option>today</option>
              <option>tomorrow</option>
              <option>later this week</option>
            </select>
          </label>
        </div>
        <div className="send">
          <p>Asks about stock only. This is not an order.</p>
          <button className="btn" type="submit">
            Ask on WhatsApp
          </button>
        </div>
        <p className="reply" role="status" hidden={!reply}>
          {reply}
        </p>
      </form>
    </div>
  );
}
