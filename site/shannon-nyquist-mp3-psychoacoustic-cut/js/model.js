export function nyquistHz(sampleRateHz) { return Math.max(0, sampleRateHz) / 2; }
export function pcmKbps(sampleRateHz, bitDepth, channels) {
  return (Math.max(0, sampleRateHz) * Math.max(1, bitDepth) * Math.max(1, channels)) / 1000;
}
export function mbPerMin(kbps) { return (Math.max(0, kbps) * 60) / (8 * 1000); }
export function discardedShare(codecKbps, rawKbps) {
  return rawKbps > 0 ? Math.max(0, 1 - codecKbps / rawKbps) : 0;
}
