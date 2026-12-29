import { HOURS } from '../data/store.js';

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/* Day and time at the store, wherever the visitor is */
export const storeTime = date => {
  const parts = {};
  for (const p of new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date))
    parts[p.type] = p.value;
  return { day: DAYS.indexOf(parts.weekday), time: `${parts.hour}:${parts.minute}` };
};

/* 22:00 becomes 10 pm */
export const clock = t => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`;
};

export const openStatus = date => {
  const { day, time } = storeTime(date),
    open = HOURS[day];
  if (open && time >= open[0] && time < open[1]) return `Open now until ${clock(open[1])}`;
  if (open && time < open[0]) return `Opens today at ${clock(open[0])}`;
  return 'Closed right now';
};
