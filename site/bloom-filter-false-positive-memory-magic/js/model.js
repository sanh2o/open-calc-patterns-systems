export function bitsPerItem(p) {
  const pc = Math.max(1e-12, Math.min(0.999, p));
  return -Math.log(pc) / (Math.LN2 * Math.LN2);
}
export function optimalK(mPerN) {
  return Math.max(1, Math.round(Math.max(0.1, mPerN) * Math.LN2));
}
export function fpRate(mPerN, k) {
  return Math.pow(1 - Math.exp(-k / Math.max(0.1, mPerN)), k);
}
export function totalGB(n, mPerN) {
  return (n * mPerN) / (8 * 1e9);
}
