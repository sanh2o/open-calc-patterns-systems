export function dftOps(n) { return n * n; }
export function fftOps(n) { return 5 * n * Math.log2(Math.max(2, n)); }
export function fftSpeedup(n) { return dftOps(n) / fftOps(n); }
