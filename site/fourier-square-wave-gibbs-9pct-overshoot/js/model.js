export const GIBBS_LIMIT_OVERSHOOT = 0.0894898722; // (2/pi)*Si(pi) - 1 ≈ 1.17898/2 -> 8.95% of jump height 2
export function squarePartial(x, numTerms) {
  let sum = 0;
  for (let k = 1; k <= numTerms; k++) {
    const m = 2 * k - 1;
    sum += Math.sin(m * x) / m;
  }
  return (4 / Math.PI) * sum;
}
export function peakOvershootPct(numTerms) {
  // Exact peak of square partial sum sits right at x = pi / (2 * numTerms)
  const xPeak = Math.PI / (2 * Math.max(1, numTerms));
  const val = squarePartial(xPeak, numTerms);
  return Math.max(0, (val - 1) / 2); // fraction of full jump height (2.0 from -1 to +1)
}
