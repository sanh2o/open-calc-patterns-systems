export function kaplanMeier(events) {
  const total = events.reduce((s, e) => s + e.d + e.c, 0);
  let n = total, S = 1, gwSum = 0;
  const rows = [];
  for (const e of events) {
    const prevN = n;
    if (prevN > 0 && e.d > 0) {
      S *= 1 - e.d / prevN;
      if (prevN > e.d) gwSum += e.d / (prevN * (prevN - e.d));
    }
    const se = S * Math.sqrt(gwSum);
    rows.push({ t: e.t, nAtRisk: prevN, d: e.d, c: e.c, S, se });
    n -= e.d + e.c;
  }
  return rows;
}
export function naiveSurvival(events) {
  const total = events.reduce((s, e) => s + e.d + e.c, 0);
  const deaths = events.reduce((s, e) => s + e.d, 0);
  return total ? 1 - deaths / total : 1;
}
