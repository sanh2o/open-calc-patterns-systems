export function kochPerimRatio(n) {
  return Math.pow(4 / 3, Math.max(0, n));
}
export function kochAreaRatio(n) {
  return 1 + 0.6 * (1 - Math.pow(4 / 9, Math.max(0, n)));
}
export function kochEdges(n) {
  return 3 * Math.pow(4, Math.max(0, Math.round(n)));
}
