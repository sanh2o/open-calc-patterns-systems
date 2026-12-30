function erf(x) {
  const s = x < 0 ? -1 : 1; x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t*Math.exp(-x*x);
  return s * y;
}
export function compute({ kSigma = 3.0 } = {}) {
  const k = Math.max(1.05, Math.min(7.0, Number.isFinite(Number(kSigma)) ? Number(kSigma) : 3.0));
  const chebPct = (1 / (k * k)) * 100;
  const gaussPct = Math.max(1e-10, (1 - erf(k / Math.SQRT2)) * 100);
  const looseRatio = chebPct / gaussPct;
  return { chebPct, gaussPct, looseRatio, log10Ratio: Math.log10(looseRatio) };
}
