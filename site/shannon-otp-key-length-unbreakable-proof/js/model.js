export function otpRatioVsAes(msgBytes) {
  return Math.max(0, msgBytes) / 32;
}
export function twoPadLeakBits(msgBits, reusedPairs = 1) {
  return reusedPairs >= 1 ? Math.max(0, msgBits) : 0;
}
