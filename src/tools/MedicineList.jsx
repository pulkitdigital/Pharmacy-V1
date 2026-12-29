import { useEffect, useRef, useState } from 'react';
import { Table } from '../components/DataTable.jsx';
import Section from '../components/Section.jsx';

const TIMES = ['Morning', 'Afternoon', 'Night'];
const EMPTY = { name: '', amount: '', times: [] };
const EXAMPLE = { id: 0, name: 'Example medicine 500 mg', amount: '1 tablet', times: ['Morning', 'Night'] };

/* Stays on screen only. Nothing is saved or sent. */
export default function MedicineList() {
  const [list, setList] = useState([EXAMPLE]),
    [draft, setDraft] = useState(EMPTY);
  const nextId = useRef(1),
    nameInput = useRef(null);

  useEffect(() => {
    const done = () => document.body.classList.remove('listing');
    window.addEventListener('afterprint', done);
    return () => {
      done();
      window.removeEventListener('afterprint', done);
    };
  }, []);

  const add = e => {
    e.preventDefault();
    const name = draft.name.trim();
    if (!name) return;
    setList([...list.filter(m => m !== EXAMPLE), { ...draft, name, id: nextId.current++ }]);
    setDraft(EMPTY);
    nameInput.current.focus();
  };
  const toggle = time =>
    setDraft({
      ...draft,
      times: draft.times.includes(time) ? draft.times.filter(t => t !== time) : [...draft.times, time],
    });
  const print = () => {
    document.body.classList.add('listing');
    window.print();
  };

  return (
    <Section
      id="chart"
      className="chart"
      title="Make your medicine list"
      lead="Print it for your wallet, your doctor or whoever looks after you."
      action={
        <button className="btn" type="button" id="print" onClick={print}>
          Print the list
        </button>
      }
    >
      <form onSubmit={add}>
        <label>
          Medicine and strength
          <input
            ref={nameInput}
            type="text"
            maxLength={60}
            required
            placeholder="As written on the strip"
            value={draft.name}
            onChange={e => setDraft({ ...draft, name: e.target.value })}
          />
        </label>
        <label>
          How much
          <input
            type="text"
            maxLength={30}
            placeholder="1 tablet"
            value={draft.amount}
            onChange={e => setDraft({ ...draft, amount: e.target.value })}
          />
        </label>
        <fieldset>
          <legend>When</legend>
          {TIMES.map(t => (
            <label key={t}>
              <input type="checkbox" checked={draft.times.includes(t)} onChange={() => toggle(t)} /> {t}
            </label>
          ))}
        </fieldset>
        <button className="btn ghost" type="submit">
          Add to list
        </button>
      </form>
      <Table columns={['Medicine', 'How much', ...TIMES, <span className="sr">Remove</span>]}>
        <tbody id="meds">
          {list.map(m => (
            <tr key={m.id}>
              <th scope="row">{m.name}</th>
              <td data-h="How much">{m.amount}</td>
              {TIMES.map(t => (
                <td key={t} data-h={t}>
                  {m.times.includes(t) ? 'Yes' : null}
                </td>
              ))}
              <td>
                <button
                  type="button"
                  aria-label={`Remove ${m.name}`}
                  onClick={() => setList(list.filter(x => x !== m))}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <p className="small">
        Copy doses from your prescription. This list stays on your screen and is cleared when you close the
        page.
      </p>
    </Section>
  );
}
