function gammaHalfPlusOne(d) {
  if (d === 0) return 1;
  if (d === 1) return Math.sqrt(Math.PI) / 2;
  return (d / 2) * gammaHalfPlusOne(d - 2);
}
export function sphereVol(d) {
  return Math.pow(Math.PI, d / 2) / gammaHalfPlusOne(d);
}
export function shellFrac(d, eps = 0.05) {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, eps)), Math.max(0, d));
}
