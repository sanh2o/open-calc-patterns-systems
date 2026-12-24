export function ruinWinProb(k, target, p = 18 / 38) {
  if (k <= 0) return 0;
  if (k >= target) return 1;
  if (Math.abs(p - 0.5) < 1e-12) return k / target;
  const r = (1 - p) / p;
  if (Math.pow(r, target) === Infinity) return 0;
  return (1 - Math.pow(r, k)) / (1 - Math.pow(r, target));
}
