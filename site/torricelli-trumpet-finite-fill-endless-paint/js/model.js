export function hornVol(L) {
  return Math.PI * (1 - 1 / Math.max(1, L));
}
export function hornAreaLower(L) {
  return 2 * Math.PI * Math.log(Math.max(1, L));
}
