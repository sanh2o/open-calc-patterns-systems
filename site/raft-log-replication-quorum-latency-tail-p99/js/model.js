export function compute({ nodes = 5, meanMs = 10 } = {}) {
  const N = Math.max(3, Math.round(Number.isFinite(Number(nodes)) ? Number(nodes) : 5));
  const mu = Math.max(1, Number.isFinite(Number(meanMs)) ? Number(meanMs) : 10);
  const q = Math.floor(N / 2) + 1;
  // Exact E[X_(k)] for i.i.d. Exp(mean=mu): mu * sum_{i=0..k-1} 1/(N-i)
  let quorumMs = 0;
  for (let i = 0; i < q; i++) quorumMs += mu / (N - i);
  let allMs = 0;
  for (let i = 0; i < N; i++) allMs += mu / (N - i);
  return { quorumMs, allMs, savedPct: ((allMs - quorumMs) / allMs) * 100, speedup: allMs / quorumMs, q };
}
