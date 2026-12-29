import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/* Shared by the planner and the product cards, whose buttons fill in the stock form */
export function useVisitPlan() {
  const [tab, setTab] = useState('bring'),
    [item, setItem] = useState(''),
    [reply, setReply] = useState('');
  const input = useRef(null);
  const askFor = product => {
    flushSync(() => {
      setTab('stock');
      setItem(product);
      setReply('');
    });
    input.current.form.scrollIntoView({ block: 'center' });
    input.current.focus({ preventScroll: true });
  };
  return { tab, setTab, item, setItem, reply, setReply, input, askFor };
}
