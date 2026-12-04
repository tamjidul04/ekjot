// Small formatting helpers shared by all pages.

export const tk = (n) => `Tk ${Math.round(n).toLocaleString('en-US')}`;

export const kg = (n) => `${Number.isInteger(n) ? n : n.toFixed(1)} kg`;

export const pct = (n) => `${Math.round(n)}%`;

// '2026-12-14' -> '14 Dec'
export const shortDate = (iso) => {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

// Days between two ISO dates (b - a).
export const daysBetween = (a, b) =>
  Math.round((new Date(`${b}T00:00:00`) - new Date(`${a}T00:00:00`)) / 86400000);

export const addDays = (iso, days) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};
