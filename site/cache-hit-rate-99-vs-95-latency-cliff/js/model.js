export function ematMs(hitRate, tHit = 1, tMiss = 100) {
  const h = Math.max(0, Math.min(1, hitRate));
  return h * tHit + (1 - h) * tMiss;
}
export function missMult(hitRate, baselineHit = 0.99) {
  return (1 - hitRate) / Math.max(1e-9, 1 - baselineHit);
}
