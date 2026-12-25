export function paretoGini(alpha) {
  return alpha <= 1 ? 1 : 1 / (2 * alpha - 1);
}
export function paretoTopShare(topFrac, alpha) {
  if (alpha <= 1) return 1;
  return Math.pow(topFrac, 1 - 1 / alpha);
}
export function lorenzY(p, alpha) {
  if (alpha <= 1) return p === 1 ? 1 : 0;
  return 1 - Math.pow(1 - p, 1 - 1 / alpha);
}
export function discreteGini(values) {
  const n = values.length;
  if (!n) return 0;
  const s = [...values].sort((a, b) => a - b);
  const sum = s.reduce((a, b) => a + b, 0);
  if (sum <= 0) return 0;
  let num = 0;
  for (let i = 0; i < n; i++) num += (i + 1) * s[i];
  return (2 * num) / (n * sum) - (n + 1) / n;
}
