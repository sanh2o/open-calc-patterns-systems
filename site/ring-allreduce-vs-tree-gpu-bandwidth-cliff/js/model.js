export function compute({ nGpus, tensorMb, bwGbps, hopUs }) {
  const N = Math.max(2, Math.round(Number(nGpus)));
  const M_gb = Math.max(0.01, Number(tensorMb)) / 1000; // GB
  const B = Math.max(1, Number(bwGbps)); // GB/s per GPU link
  const alphaMs = Math.max(0.1, Number(hopUs)) / 1000; // ms per hop
  const logN = Math.log2(N);
  // Parameter server: single bottleneck receives (N-1) tensors & broadcasts (N-1)
  const psMs = 2 * alphaMs + (2 * (N - 1) * M_gb / B) * 1000;
  // Ring-AllReduce (scatter-reduce + allgather): 2(N-1) hops, 2(N-1)/N * M volume
  const ringMs = 2 * (N - 1) * alphaMs + (2 * ((N - 1) / N) * M_gb / B) * 1000;
  // Binary-tree AllReduce: 2*log2(N) steps, full tensor M per step
  const treeMs = 2 * logN * alphaMs + (2 * logN * M_gb / B) * 1000;
  const ringSpeedupVsPs = psMs / ringMs;
  const treeVsRingRatio = treeMs / ringMs; // >1 means Ring is faster
  return { psMs, ringMs, treeMs, ringSpeedupVsPs, treeVsRingRatio };
}
