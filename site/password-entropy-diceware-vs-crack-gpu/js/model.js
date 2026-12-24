export const SEC_PER_YEAR = 365.25 * 86400;
export function entropyBits(len, alphabetSize) {
  return Math.max(0, len) * Math.log2(Math.max(2, alphabetSize));
}
export function medianCrackSeconds(bits, guessesPerSec = 1e11) {
  return 0.5 * Math.pow(2, Math.max(0, bits)) / Math.max(1, guessesPerSec);
}
export function formatDuration(sec) {
  if (sec < 1e-3) return `${(sec * 1e6).toFixed(0)} µs`;
  if (sec < 60) return `${sec.toFixed(1)} s`;
  if (sec < 3600) return `${(sec / 60).toFixed(1)} min`;
  if (sec < 86400) return `${(sec / 3600).toFixed(1)} h`;
  if (sec < SEC_PER_YEAR) return `${(sec / 86400).toFixed(1)} d`;
  const yr = sec / SEC_PER_YEAR;
  if (yr < 1e6) return `${yr.toFixed(0)} yr`;
  return `${yr.toExponential(1)} yr`;
}
