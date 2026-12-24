export function maxCompressPct(kBits) {
  return 100 * Math.pow(2, -Math.max(0, kBits));
}
export function oneInCount(kBits) {
  return Math.pow(2, Math.max(0, kBits));
}
