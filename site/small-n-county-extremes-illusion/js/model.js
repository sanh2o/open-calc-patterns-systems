export function funnelBand(N, { p = 0.005 } = {}) {
  const se = Math.sqrt((p * (1 - p)) / Math.max(1, N));
  const loPct = Math.max(0, (p - 1.96 * se) * 100);
  const hiPct = (p + 1.96 * se) * 100;
  return { N, sePct: se * 100, loPct, hiPct, widthPct: hiPct - loPct, hiPer100k: (p + 1.96 * se) * 1e5 };
}
