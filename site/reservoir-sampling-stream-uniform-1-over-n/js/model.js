export function compute({ streamN, resK }) {
  const N = Math.max(10, Number(streamN));
  const k = Math.max(1, Math.min(N, Math.round(Number(resK))));
  const inclProb = k / N;
  // Exact expected replacements after filling initial k slots: k * sum_{i=k+1..N} 1/i ~ k * ln(N / k)
  const expectedSwaps = k * Math.log(N / k);
  // Algorithm R makes (N - k) RNG calls; Algorithm L makes ~k * (1 + ln(N/k)) RNG calls
  const algoRRng = N - k;
  const algoLRng = Math.max(1, k * (1 + Math.log(N / k)));
  const algoLSpeedup = algoRRng / algoLRng;
  return { inclProb, expectedSwaps, algoLRng, algoLSpeedup };
}
