export function tankEstimate(mMax, kSample) {
  const k = Math.max(1, Math.min(mMax, Math.round(kSample)));
  return mMax + mMax / k - 1;
}
export function tailGap(mMax, kSample) {
  return tankEstimate(mMax, kSample) - mMax;
}
export function stdErrorEst(mMax, kSample) {
  const n = tankEstimate(mMax, kSample);
  const k = Math.max(1, Math.min(mMax, Math.round(kSample)));
  return Math.sqrt(Math.max(0, ((n - k) * (n + 1)) / (k * (k + 2))));
}
