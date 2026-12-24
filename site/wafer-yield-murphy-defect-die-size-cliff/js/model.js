export function poissonYield(areaMm2, d0Cm2 = 0.25) {
  return Math.exp(-d0Cm2 * (Math.max(0, areaMm2) / 100));
}
export function murphyYield(areaMm2, d0Cm2 = 0.25) {
  const x = d0Cm2 * (Math.max(0, areaMm2) / 100);
  if (x < 1e-6) return 1;
  const r = (1 - Math.exp(-x)) / x;
  return r * r;
}
