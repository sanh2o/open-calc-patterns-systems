function comb(n, k) {
  let c = 1;
  for (let i = 1; i <= k; i++) c = c * (n - i + 1) / i;
  return c;
}
export function quorumSize(n) { return Math.floor(n / 2) + 1; }
export function faultTol(n) { return Math.floor((Math.max(1, n) - 1) / 2); }
export function quorumAvail(n, p = 0.99) {
  const q = quorumSize(n);
  let sum = 0;
  for (let k = q; k <= n; k++) sum += comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  return sum;
}
