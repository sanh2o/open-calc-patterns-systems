export function rsCorrectableErrors(nTotal, kData) {
  return Math.floor(Math.max(0, nTotal - kData) / 2);
}
export function rsCorrectableErasures(nTotal, kData) {
  return Math.max(0, nTotal - kData);
}
export function survivesDamage(damagedBytes, nTotal, kData, knownErasures = false) {
  const limit = knownErasures ? rsCorrectableErasures(nTotal, kData) : rsCorrectableErrors(nTotal, kData);
  return damagedBytes <= limit;
}
