export function fwer(m, alpha = 0.05) {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, alpha)), Math.max(0, m));
}
export function bonferroni(m, alpha = 0.05) {
  return alpha / Math.max(1, m);
}
