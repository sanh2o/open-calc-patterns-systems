export function ssdYears(tbw, gbPerDay, waf = 1.5) {
  return (tbw * 1000) / (Math.max(1, gbPerDay) * Math.max(1.0, waf) * 365);
}
export function realGbDay(gbPerDay, waf = 1.5) {
  return Math.max(0, gbPerDay) * Math.max(1.0, waf);
}
