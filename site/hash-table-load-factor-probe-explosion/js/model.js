export function probesHit(alpha) {
  const a = Math.max(0, Math.min(0.99, alpha));
  return 0.5 * (1 + 1 / (1 - a));
}
export function probesMiss(alpha) {
  const a = Math.max(0, Math.min(0.99, alpha));
  return 0.5 * (1 + 1 / ((1 - a) * (1 - a)));
}
