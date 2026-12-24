export function paretoMedianRemaining(age, alpha = 1.0) {
  return Math.max(0.1, age) * (Math.pow(2, 1 / Math.max(0.2, alpha)) - 1);
}
export function expMedianRemaining(lambda = 0.02) {
  return Math.LN2 / Math.max(1e-6, lambda);
}
export function weibullMedianRemaining(age, scaleL = 50, beta = 2.5) {
  const a = Math.max(0, age), b = Math.max(0.5, beta);
  return Math.pow(Math.pow(a, b) + Math.pow(scaleL, b) * Math.LN2, 1 / b) - a;
}
