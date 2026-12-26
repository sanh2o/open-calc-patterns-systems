export function buffonProb(lengthL, spacingD) {
  const r = Math.max(0, lengthL) / Math.max(1e-9, spacingD);
  if (r <= 1) return (2 * r) / Math.PI;
  // Exact general long-needle formula (L > d)
  return (2 * r) / Math.PI - (2 / Math.PI) * (Math.sqrt(r * r - 1) - Math.acos(1 / r)) + 0;
}
export function piFromShortCrossings(lengthL, spacingD, drops, crossings) {
  if (crossings <= 0) return Infinity;
  return (2 * lengthL * drops) / (spacingD * crossings);
}
export function simulateBuffon(drops, r = 1.0, seed = 2026) {
  let s = seed >>> 0, cross = 0;
  for (let i = 0; i < drops; i++) {
    s = (1664525 * s + 1013904223) >>> 0;
    const dist = (s / 4294967296) * 0.5; // distance from nearest line [0, d/2]
    s = (1664525 * s + 1013904223) >>> 0;
    const theta = (s / 4294967296) * (Math.PI / 2);
    if (dist <= 0.5 * r * Math.sin(theta)) cross++;
  }
  return { drops, cross, prob: cross / Math.max(1, drops) };
}
