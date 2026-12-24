export function fermiTuners(popM = 2.7, hhSize = 2.5, pianoFrac = 0.05, tunesPerYr = 1, jobsPerTuner = 500) {
  return ((popM * 1e6) / Math.max(1, hhSize)) * pianoFrac * tunesPerYr / Math.max(1, jobsPerTuner);
}
export function errorFactorRSS(perFactor, k = 5) {
  return Math.pow(Math.max(1, perFactor), Math.sqrt(Math.max(1, k)));
}
export function errorFactorWorst(perFactor, k = 5) {
  return Math.pow(Math.max(1, perFactor), Math.max(1, k));
}
