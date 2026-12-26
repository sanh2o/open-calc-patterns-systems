export function storageOverhead(k, m) {
  return (k + m) / Math.max(1, k);
}
export function savingsVs3xPct(k, m) {
  return (1 - storageOverhead(k, m) / 3) * 100;
}
export function binom(n, r) {
  if (r < 0 || r > n) return 0;
  let c = 1;
  for (let i = 1; i <= r; i++) c = (c * (n - i + 1)) / i;
  return c;
}
export function stripeLossProb(k, m, driveFailP = 0.01) {
  const n = k + m;
  let p = 0;
  for (let i = m + 1; i <= n; i++) {
    p += binom(n, i) * Math.pow(driveFailP, i) * Math.pow(1 - driveFailP, n - i);
  }
  return p;
}
