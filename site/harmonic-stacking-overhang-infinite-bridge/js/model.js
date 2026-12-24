export function harmonicOverhang(n) {
  let sum = 0;
  for (let k = 1; k <= Math.max(1, Math.round(n)); k++) sum += 1 / k;
  return 0.5 * sum;
}
export function blocksNeeded(targetL) {
  if (targetL <= 0) return 0;
  if (targetL <= 3) {
    let sum = 0, k = 0;
    while (0.5 * sum < targetL && k < 500) { k++; sum += 1 / k; }
    return k;
  }
  return Math.exp(2 * targetL - 0.5772156649);
}
