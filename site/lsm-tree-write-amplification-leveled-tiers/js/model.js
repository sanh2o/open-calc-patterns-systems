export function leveledWriteAmp(t, l) {
  return Math.max(1, l) * Math.max(2, t);
}
export function tieredWriteAmp(l) {
  return Math.max(1, l) + 1;
}
export function leveledSpaceAmp(t) {
  return 1 + 1 / Math.max(2, t);
}
export function maxKeysRatio(t, l) {
  return Math.pow(Math.max(2, t), Math.max(1, l));
}
