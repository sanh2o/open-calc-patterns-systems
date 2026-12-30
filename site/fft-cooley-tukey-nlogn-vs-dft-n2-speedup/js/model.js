export function compute({ exp2 = 20 } = {}) {
  const k = Math.max(4, Math.min(30, Math.round(Number.isFinite(Number(exp2)) ? Number(exp2) : 20)));
  const n = Math.pow(2, k);
  const speedup = n / k; // N^2 / (N * log2(N)) = N / log2(N) exact!
  const log10Speedup = Math.log10(speedup);
  const fftOpsM = (n * k) / 1e6;
  return { speedup, log10Speedup, fftOpsM, n };
}
