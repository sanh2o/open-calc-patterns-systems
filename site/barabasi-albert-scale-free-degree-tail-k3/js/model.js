export function compute({ degreeK = 10, linksM = 2 } = {}) {
  const m = Math.max(1, Math.min(10, Math.round(Number.isFinite(Number(linksM)) ? Number(linksM) : 2)));
  const k = Math.max(m, Math.min(200, Math.round(Number.isFinite(Number(degreeK)) ? Number(degreeK) : 10)));
  // Exact Bollobas-Riordan BA stationary degree distribution: P(k) = 2*m*(m+1) / (k*(k+1)*(k+2))
  const probPct = ((2 * m * (m + 1)) / (k * (k + 1) * (k + 2))) * 100;
  const tailPct = ((m * (m + 1)) / (k * (k + 1))) * 100; // P(degree >= k) telescoping exact!
  const logProb = Math.log10(Math.max(1e-12, probPct / 100));
  return { probPct, tailPct, logProb, avgDegree: 2 * m };
}
