const TIME = String.raw`(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)`;
const DAILY = new RegExp(String.raw`^(?:open )?(?:every ?day|daily|all (?:7 )?days)[,:]?\s*(?:from )?${TIME}\s*(?:to|till|until|-|–)\s*${TIME}\.?$`, 'i');

/** Reads one plain line such as "Every day, 8 am to 10 pm". A lunch break, a holiday or anything else returns null, and the website shows the text only. */
export function readHours(text) {
  const m = DAILY.exec((text || '').trim());
  if (!m || +m[1] > 12 || +m[4] > 12) return null;
  const hour = (h, min, half) => (h % 12) + (min || 0) / 60 + (half.toLowerCase() === 'pm' ? 12 : 0);
  const from = hour(m[1], m[2], m[3]), to = hour(m[4], m[5], m[6]) || 24;
  return to > from ? { from, to } : null;
}

/** The hour now in India, wherever the visitor's phone clock is set. */
export function indiaHour(now = Date.now()) {
  const d = new Date(now + 5.5 * 36e5);
  return d.getUTCHours() + d.getUTCMinutes() / 60;
}
