export function pondFrac(day, fullDay = 30, dblDays = 1) {
  return Math.pow(2, (day - fullDay) / Math.max(0.1, dblDays));
}
export function daysToFull(currentFrac, dblDays = 1) {
  return Math.max(0, dblDays * Math.log2(1 / Math.max(1e-12, currentFrac)));
}
