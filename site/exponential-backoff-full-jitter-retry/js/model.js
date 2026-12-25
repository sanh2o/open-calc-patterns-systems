export function expCapMs(attempt, baseMs = 100, capMs = 3000) {
  return Math.min(capMs, baseMs * Math.pow(2, attempt));
}
export function expectedWaitMs(attempt, baseMs = 100, capMs = 3000, mode = 'full') {
  const c = expCapMs(attempt, baseMs, capMs);
  if (mode === 'none') return c;
  if (mode === 'equal') return 0.75 * c;
  return 0.5 * c;
}
export function cumulativeWaitMs(retries, baseMs = 100, capMs = 3000, mode = 'full') {
  let sum = 0;
  for (let i = 0; i < retries; i++) sum += expectedWaitMs(i, baseMs, capMs, mode);
  return sum;
}
