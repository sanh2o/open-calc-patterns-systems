export const KB = 1.380649e-23;
export function landauerJ(tempK = 300) {
  return KB * Math.max(0.01, tempK) * Math.LN2;
}
export function overheadRatio(actualJ, tempK = 300) {
  return Math.max(0, actualJ) / landauerJ(tempK);
}
export function eraseBytesJ(bytes, tempK = 300) {
  return Math.max(0, bytes) * 8 * landauerJ(tempK);
}
