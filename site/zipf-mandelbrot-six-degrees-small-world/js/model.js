export function smallWorldHops(popN, degreeK) {
  return Math.log(Math.max(2, popN)) / Math.log(Math.max(2, degreeK));
}
export function ringHops(popN, degreeK) {
  return Math.max(2, popN) / (4 * Math.max(1, degreeK));
}
