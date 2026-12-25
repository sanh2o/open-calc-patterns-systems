export function linearProbeAvgMiss(load) {
  const a = Math.min(0.99, Math.max(0, load));
  return 0.5 * (1 + 1 / Math.pow(1 - a, 2));
}
export function linearProbeAvgHit(load) {
  const a = Math.min(0.99, Math.max(0, load));
  return 0.5 * (1 + 1 / (1 - a));
}
export function cuckooWorstCaseReads(k) {
  return k;
}
