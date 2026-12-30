export function compute({ logN = 6 } = {}) {
  const N = Math.pow(10, Math.max(1, Math.min(12, Number(logN) || 6)));
  const gamma = 0.5772156649;
  const hN = Math.log(N) + gamma;
  // Exact expected search depth (successful) ≈ 2*(ln N + gamma) - 3 (or 2*ln(N) asymptotic)
  const treapDepth = Math.max(1, 2 * hN - 2);
  const idealDepth = Math.log2(N);
  const overheadRatio = treapDepth / idealDepth;
  const speedupVsSorted = N / treapDepth;
  return { treapDepth, idealDepth, overheadRatio, speedupVsSorted };
}
