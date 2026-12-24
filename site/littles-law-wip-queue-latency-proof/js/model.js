export function leadTimeDays(wip, throughputPerDay) {
  return Math.max(0, wip) / Math.max(0.01, throughputPerDay);
}
export function impliedWip(throughputPerDay, leadDays) {
  return Math.max(0, throughputPerDay) * Math.max(0, leadDays);
}
