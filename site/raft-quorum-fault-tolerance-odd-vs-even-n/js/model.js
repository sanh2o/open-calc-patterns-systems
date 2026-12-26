export function quorumSize(n) {
  return Math.floor(n / 2) + 1;
}
export function maxFaults(n) {
  return Math.floor((n - 1) / 2);
}
export function binom(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
  return r;
}
export function clusterAvailability(n, nodeUp = 0.99) {
  const q = quorumSize(n);
  let p = 0;
  for (let k = q; k <= n; k++) {
    p += binom(n, k) * Math.pow(nodeUp, k) * Math.pow(1 - nodeUp, n - k);
  }
  return p;
}
