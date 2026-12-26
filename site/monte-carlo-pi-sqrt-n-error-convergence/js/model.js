export function piStdError(n) {
  return Math.sqrt((Math.PI * (4 - Math.PI)) / Math.max(1, n));
}
export function dartsForError(targetSigma) {
  return (Math.PI * (4 - Math.PI)) / Math.pow(Math.max(1e-6, targetSigma), 2);
}
export function seededPiEstimate(n, seed = 1337) {
  let s = seed >>> 0, inside = 0;
  for (let i = 0; i < n; i++) {
    s = (1664525 * s + 1013904223) >>> 0;
    const x = s / 4294967296;
    s = (1664525 * s + 1013904223) >>> 0;
    const y = s / 4294967296;
    if (x * x + y * y <= 1) inside++;
  }
  return (4 * inside) / Math.max(1, n);
}
