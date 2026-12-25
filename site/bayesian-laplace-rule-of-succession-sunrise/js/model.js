export function laplaceProb(k, n, alpha = 1, beta = 1) {
  return (k + alpha) / (n + alpha + beta);
}
export function rawProb(k, n) {
  return n > 0 ? k / n : 0.5;
}
export function betaVariance(k, n, alpha = 1, beta = 1) {
  const a = k + alpha, b = (n - k) + beta, s = a + b;
  return (a * b) / (s * s * (s + 1));
}
