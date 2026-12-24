export function rate(ok, n) {
  return Math.max(0, ok) / Math.max(1, n);
}
export function weightedRate(rSmall, rLarge, shareSmall) {
  const w = Math.max(0, Math.min(1, shareSmall));
  return w * rSmall + (1 - w) * rLarge;
}
