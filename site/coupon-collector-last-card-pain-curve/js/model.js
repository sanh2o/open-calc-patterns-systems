export function harmonic(n) {
  let s = 0;
  for (let i = 1; i <= Math.max(1, Math.round(n)); i++) s += 1 / i;
  return s;
}
export function expectedDrawsToReach(k, n) {
  const N = Math.max(1, Math.round(n));
  const K = Math.max(0, Math.min(N, Math.round(k)));
  let s = 0;
  for (let i = 0; i < K; i++) s += N / (N - i);
  return s;
}
export function expectedFullSet(n) {
  return Math.max(1, Math.round(n)) * harmonic(n);
}
