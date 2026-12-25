export function stepResponse(t, zeta, wn = 2.0) {
  if (t <= 0) return 0;
  if (zeta < 0.9999) {
    const sq = Math.sqrt(1 - zeta * zeta);
    const wd = wn * sq;
    return 1 - Math.exp(-zeta * wn * t) * (Math.cos(wd * t) + (zeta / sq) * Math.sin(wd * t));
  }
  if (zeta <= 1.0001) {
    return 1 - (1 + wn * t) * Math.exp(-wn * t);
  }
  const sq = Math.sqrt(zeta * zeta - 1);
  const r1 = -wn * (zeta - sq), r2 = -wn * (zeta + sq);
  return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}
export function overshootPct(zeta) {
  if (zeta >= 1) return 0;
  if (zeta <= 0) return 1;
  return Math.exp((-Math.PI * zeta) / Math.sqrt(1 - zeta * zeta));
}
