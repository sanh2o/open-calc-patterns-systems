export function successProb(r, n) {
  const N = Math.max(2, Math.round(n));
  const R = Math.max(0, Math.min(N - 1, Math.round(r)));
  if (R === 0) return 1 / N;
  let sum = 0;
  for (let j = R + 1; j <= N; j++) sum += 1 / (j - 1);
  return (R / N) * sum;
}
export function optimalR(n) {
  let bestR = 0, bestP = -1;
  for (let r = 0; r < n; r++) {
    const p = successProb(r, n);
    if (p > bestP) { bestP = p; bestR = r; }
  }
  return { r: bestR, p: bestP };
}
