// Small formatting helpers shared by all pages. They follow the language switch
// (LangProvider calls setFormatLang), so Bangla mode gets Bangla digits and units.

let LANG = 'en';
export const setFormatLang = (lang) => { LANG = lang; };

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
/** Any number or string with digits -> Bangla digits in Bangla mode. */
export const num = (s) => (LANG === 'bn' ? String(s).replace(/[0-9]/g, (d) => BN_DIGITS[d]) : String(s));

export const tk = (n) => {
  const s = Math.round(n).toLocaleString('en-US');
  return LANG === 'bn' ? `৳${num(s)}` : `Tk ${s}`;
};

export const kg = (n) => {
  const s = Number.isInteger(n) ? String(n) : n.toFixed(1);
  return LANG === 'bn' ? `${num(s)} কেজি` : `${s} kg`;
};

export const pct = (n) => num(`${Math.round(n)}%`);

// '2026-12-14' -> '14 Dec' (English) or '১৪ ডিসেম্বর' (Bangla)
export const shortDate = (iso) => {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return LANG === 'bn'
    ? d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' })
    : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

// Date maths on calendar dates uses UTC throughout, so the result does not
// shift by a day in time zones ahead of UTC (Dhaka is UTC+6).
// Days between two ISO dates (b - a).
export const daysBetween = (a, b) =>
  Math.round((new Date(`${b}T00:00:00Z`) - new Date(`${a}T00:00:00Z`)) / 86400000);

// '2026-12-16', -1 -> '2026-12-15'
export const addDays = (iso, days) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};
