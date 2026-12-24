export function lengthMultiplier(rulerKm, fractalD, refRulerKm = 100) {
  return Math.pow(Math.max(0.01, rulerKm) / Math.max(0.1, refRulerKm), 1 - Math.max(1, fractalD));
}
export function halvingGainPct(fractalD) {
  return (Math.pow(2, Math.max(1, fractalD) - 1) - 1) * 100;
}
