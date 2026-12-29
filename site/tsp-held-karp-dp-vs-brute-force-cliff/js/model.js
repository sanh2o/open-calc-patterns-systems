function log10Fact(m) {
  let s = 0;
  for (let i = 2; i <= m; i++) s += Math.log10(i);
  return s;
}
export function compute({ cities, gops }) {
  const n = Math.max(4, Math.min(40, Math.round(Number(cities))));
  const opsPerSec = Math.max(0.1, Number(gops)) * 1e9;
  // Undirected brute-force tours = (n-1)! / 2
  const log10Brute = log10Fact(n - 1) - Math.log10(2);
  // Held-Karp DP ops = n^2 * 2^n
  const log10Dp = 2 * Math.log10(n) + n * Math.log10(2);
  const dpOps = n * n * Math.pow(2, n);
  const dpSec = dpOps / opsPerSec;
  // Held-Karp DP table memory: n * 2^n * 8 bytes (64-bit float) in GB
  const dpRamGb = (n * Math.pow(2, n) * 8) / 1e9;
  const log10Speedup = log10Brute - log10Dp;
  const christofidesOps = n * n * n;
  return { log10Brute, log10Dp, dpSec, dpRamGb, log10Speedup, christofidesOps };
}
