export function uslThroughput(n, alpha = 0.05, beta = 0.001) {
  return n / (1 + alpha * (n - 1) + beta * n * (n - 1));
}
export function uslPeakNodes(alpha = 0.05, beta = 0.001) {
  if (beta <= 0) return Infinity;
  return Math.sqrt((1 - alpha) / beta);
}
export function amdahlThroughput(n, alpha = 0.05) {
  return uslThroughput(n, alpha, 0);
}
