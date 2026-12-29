const DAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
export function compute({ year, month, day }) {
  let y = Math.round(Number(year));
  let m = Math.max(1, Math.min(12, Math.round(Number(month))));
  const q = Math.max(1, Math.min(31, Math.round(Number(day))));
  if (m <= 2) { m += 12; y -= 1; }
  const K = ((y % 100) + 100) % 100;
  const J = Math.floor(y / 100);
  const h = (((q + Math.floor((13 * (m + 1)) / 5) + K + Math.floor(K / 4) + Math.floor(J / 4) - 2 * J) % 7) + 7) % 7;
  const isoDow = ((h + 5) % 7) + 1; // 1=Mon .. 7=Sun
  const isLeap = (Number(year) % 4 === 0 && (Number(year) % 100 !== 0 || Number(year) % 400 === 0)) ? 1 : 0;
  return { zellerH: h, isoDow, weekday: DAYS[h], isLeap };
}
