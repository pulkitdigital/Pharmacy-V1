/* Interactive panels used in page heroes, and button groups */
import { useState } from 'react';
import { Link } from 'react-router';

export function RadioGroup({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      {options.map(([id, label]) => (
        <label key={id}>
          <input type="radio" name={name} checked={value === id} onChange={() => onChange(id)} /> {label}
        </label>
      ))}
    </fieldset>
  );
}

/* Pick one option, see its answer. options: { label, title, text, to, link } */
export function ChoicePanel({ name, legend, options }) {
  const [picked, setPicked] = useState(0);
  const { title, text, to, link } = options[picked];
  return (
    <div className="panel">
      <RadioGroup
        legend={legend}
        name={name}
        options={options.map((o, i) => [i, o.label])}
        value={picked}
        onChange={setPicked}
      />
      <div className="choice" aria-live="polite">
        <h3>{title}</h3>
        <p>{text}</p>
        <Link to={to}>{link}</Link>
      </div>
    </div>
  );
}

/* Tick what you see; it names what is missing */
export function CheckPanel({ title, items, start, done }) {
  const [ticked, setTicked] = useState([]);
  const missing = items.filter(item => !ticked.includes(item));
  const toggle = item =>
    setTicked(ticked.includes(item) ? ticked.filter(t => t !== item) : [...ticked, item]);
  return (
    <div className="panel">
      <p className="ptitle">{title}</p>
      <div className="checks">
        {items.map(item => (
          <label key={item}>
            <input type="checkbox" checked={ticked.includes(item)} onChange={() => toggle(item)} /> {item}
          </label>
        ))}
      </div>
      <p className="reply" role="status">
        {!missing.length ? done : !ticked.length ? start : `Still missing: ${missing.join(', ')}.`}
      </p>
    </div>
  );
}

export function Chips({ label, options, value, onChange }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>
          {text}
        </button>
      ))}
    </div>
  );
}
