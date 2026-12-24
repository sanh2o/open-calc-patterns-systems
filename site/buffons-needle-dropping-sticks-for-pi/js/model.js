export function buffonProb(ratioLD = 1) {
  const r = Math.max(0.05, Math.min(1, ratioLD));
  return (2 * r) / Math.PI;
}
export function piStdErr(nDrops, ratioLD = 1) {
  const p = buffonProb(ratioLD);
  return Math.PI * Math.sqrt((1 - p) / (p * Math.max(1, nDrops)));
}
