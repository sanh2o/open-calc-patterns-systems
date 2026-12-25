// Conway's exact leading-number algorithm for fair coin expected waiting time!
export function expectedFlipsFair(pattern) {
  const n = pattern.length;
  let total = 0;
  for (let k = 1; k <= n; k++) {
    // Check if prefix of length k equals suffix of length k
    if (pattern.slice(0, k) === pattern.slice(n - k)) total += Math.pow(2, k);
  }
  return total;
}
export function expectedFlipsAllHeads(len, p = 0.5) {
  // Exact formula for k consecutive Heads with biased coin p: (1/p^k - 1) / (1 - p)
  const pk = Math.pow(p, len);
  return (1 - pk) / (pk * (1 - p));
}
