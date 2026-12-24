export function wasteMW(itMW, pue) {
  return Math.max(0, itMW) * Math.max(0, pue - 1);
}
export function wasteGwhYr(itMW, pue) {
  return wasteMW(itMW, pue) * 8.76;
}
export function wasteCostMusd(itMW, pue, usdPerKwh = 0.08) {
  return wasteGwhYr(itMW, pue) * usdPerKwh;
}
