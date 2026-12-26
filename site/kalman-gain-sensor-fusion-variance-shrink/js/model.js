export function kalmanGain(pVar, rVar) {
  return pVar / Math.max(1e-12, pVar + rVar);
}
export function fusedVariance(pVar, rVar) {
  return (pVar * rVar) / Math.max(1e-12, pVar + rVar);
}
export function fusedEstimate(xPred, zMeas, pVar, rVar) {
  const k = kalmanGain(pVar, rVar);
  return xPred + k * (zMeas - xPred);
}
