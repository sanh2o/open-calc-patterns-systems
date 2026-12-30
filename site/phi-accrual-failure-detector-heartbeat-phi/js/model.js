function normCdf(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * ax);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return 0.5 * (1 + sign * erf);
}
export function compute({ gapMs = 1500, meanMs = 1000, sigmaMs = 200 } = {}) {
  const t = Math.max(0, Number(gapMs) || 1500);
  const m = Math.max(100, Number(meanMs) || 1000);
  const s = Math.max(20, Number(sigmaMs) || 200);
  const z = (t - m) / s;
  // Exact upper-tail probability clamped slightly for numeric stability
  const pAlive = Math.max(1e-12, 1 - normCdf(z));
  const phi = Math.max(0, -Math.log10(pAlive));
  const falseAlarmPct = pAlive * 100;
  return { z, phi, pAlive, falseAlarmPct };
}
