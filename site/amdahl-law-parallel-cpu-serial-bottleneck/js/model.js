export function amdahl(p, n) {
  const pf = Math.max(0, Math.min(1, p));
  return 1 / ((1 - pf) + pf / Math.max(1, n));
}
export function amdahlMax(p) {
  if (p >= 1) return 1e9;
  return 1 / (1 - Math.max(0, p));
}
