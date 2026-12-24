export function binEntropy(p) {
  if (p <= 0 || p >= 1) return 0;
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}
export function huffmanWaste(p) {
  const h = binEntropy(p);
  return h > 0 ? 1 / h : Infinity;
}
