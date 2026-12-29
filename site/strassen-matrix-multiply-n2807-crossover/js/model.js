function strassenOps(n, leaf) {
  if (n <= leaf) return 2 * n * n * n - n * n;
  const half = n / 2;
  return 7 * strassenOps(half, leaf) + 18 * half * half;
}
export function compute({ pow2, leafPow }) {
  const k = Math.max(3, Math.min(14, Math.round(Number(pow2))));
  const lp = Math.max(0, Math.min(k, Math.round(Number(leafPow))));
  const n = Math.pow(2, k);
  const leaf = Math.pow(2, lp);
  const naiveOps = 2 * n * n * n - n * n;
  const strassOps = strassenOps(n, leaf);
  const speedupX = naiveOps / strassOps;
  const flopsSavedPct = 1 - strassOps / naiveOps;
  const levels = k - lp;
  return { n, leaf, naiveOps, strassOps, speedupX, flopsSavedPct, levels };
}
