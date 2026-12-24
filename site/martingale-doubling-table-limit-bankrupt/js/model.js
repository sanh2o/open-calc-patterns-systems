export function bankrollUnits(k) {
  return Math.pow(2, Math.max(1, k)) - 1;
}
export function bustProb(k, q = 19 / 37) {
  return Math.pow(Math.max(0, Math.min(1, q)), Math.max(1, k));
}
export function cycleEV(k, q = 19 / 37) {
  return 1 - Math.pow(2 * q, Math.max(1, k));
}
