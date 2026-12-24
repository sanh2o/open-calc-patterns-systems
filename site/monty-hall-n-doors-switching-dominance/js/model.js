export function stayProb(nDoors) { return 1 / Math.max(3, Math.round(nDoors)); }
export function switchProb(nDoors, kOpened) {
  const n = Math.max(3, Math.round(nDoors));
  const k = Math.max(0, Math.min(n - 2, Math.round(kOpened)));
  return (n - 1) / (n * (n - 1 - k));
}
export function switchAdvantageRatio(nDoors, kOpened) {
  return switchProb(nDoors, kOpened) / stayProb(nDoors);
}
