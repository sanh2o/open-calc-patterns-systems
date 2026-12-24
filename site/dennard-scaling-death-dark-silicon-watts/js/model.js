export function relPower(v, fGhz, v0 = 0.8, f0 = 3.0) {
  return Math.pow(Math.max(0.3, v) / v0, 2) * (Math.max(0.5, fGhz) / f0);
}
export function chipWatts(v, fGhz, baseW = 65) {
  return baseW * relPower(v, fGhz);
}
