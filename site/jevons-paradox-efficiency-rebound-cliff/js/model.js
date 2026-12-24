export function energyRatio(efficiencyFactor, elasticityMag) {
  return Math.pow(Math.max(1, efficiencyFactor), Math.max(0, elasticityMag) - 1);
}
export function isBackfire(elasticityMag) { return elasticityMag > 1.0; }
export function netChangePct(efficiencyFactor, elasticityMag) {
  return (energyRatio(efficiencyFactor, elasticityMag) - 1) * 100;
}
