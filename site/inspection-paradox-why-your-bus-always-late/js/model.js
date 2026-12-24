export function avgWaitMin(mu, cv) {
  return 0.5 * Math.max(0, mu) * (1 + cv * cv);
}
export function waitPenaltyPct(cv) {
  return cv * cv * 100;
}
