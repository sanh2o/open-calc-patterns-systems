export function abSamplePerArm(pBase, relLift, zAlpha = 1.96, zBeta = 0.8416) {
  const delta = pBase * relLift;
  const p2 = Math.min(0.999, pBase + delta);
  const pAvg = (pBase + p2) / 2;
  const num = Math.pow(zAlpha * Math.sqrt(2 * pAvg * (1 - pAvg)) + zBeta * Math.sqrt(pBase * (1 - pBase) + p2 * (1 - p2)), 2);
  return Math.ceil(num / (delta * delta));
}
export function evanMillerRule(pBase, relLift) {
  const delta = pBase * relLift;
  return Math.ceil((16 * pBase * (1 - pBase)) / (delta * delta));
}
