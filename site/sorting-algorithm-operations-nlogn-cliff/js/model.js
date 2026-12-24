export function bubbleOps(n) { return (n * (n - 1)) / 2; }
export function insertionAvgOps(n) { return (n * (n - 1)) / 4; }
export function mergeOps(n) { return n <= 1 ? 0 : n * Math.log2(n); }
export function quickAvgOps(n) { return n <= 1 ? 0 : 2 * n * Math.log(n); }
export function speedupRatio(n) { return mergeOps(n) > 0 ? bubbleOps(n) / mergeOps(n) : 1; }
