export function compute({ logN = 8, sampleK = 1000 } = {}) {
  const N = Math.pow(10, Math.max(3, Math.min(12, Number(logN) || 8)));
  const k = Math.max(5, Math.min(N, Number(sampleK) || 1000));
  const algRCalls = N - k;
  // Exact expected replacements / Algorithm L jumps ≈ k * (1 + ln(N/k))
  const algLCalls = k * (1 + Math.log(N / k));
  const speedup = algRCalls / Math.max(1, algLCalls);
  const probEachPct = (k / N) * 100;
  return { algRCalls, algLCalls, speedup, probEachPct };
}
