export function ensFactor(up = 0.5, dn = 0.4) {
  return 1 + 0.5 * (up - dn);
}
export function timeFactor(up = 0.5, dn = 0.4) {
  return Math.sqrt(Math.max(0, (1 + up) * (1 - dn)));
}
export function wealthAt(steps, factor) {
  return Math.pow(factor, Math.max(0, steps));
}
