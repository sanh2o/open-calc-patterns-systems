function comb(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
  return r;
}
function binomTail(n, minHits, p) {
  let s = 0;
  for (let i = minHits; i <= n; i++) {
    s += comb(n, i) * Math.pow(p, i) * Math.pow(1 - p, n - i);
  }
  return s;
}
export function compute({ totalN, threshK, riskPct }) {
  const n = Math.max(1, Math.min(15, Math.round(Number(totalN))));
  const k = Math.max(1, Math.min(n, Math.round(Number(threshK))));
  const q = Math.max(0.001, Math.min(0.5, Number(riskPct) / 100));
  const coalitions = comb(n, k);
  const faultTol = n - k;
  const breachProb = binomTail(n, k, q);
  const lossProb = binomTail(n, n - k + 1, q);
  const combinedFail = breachProb + lossProb;
  return { coalitions, faultTol, breachProb, lossProb, combinedFail };
}
