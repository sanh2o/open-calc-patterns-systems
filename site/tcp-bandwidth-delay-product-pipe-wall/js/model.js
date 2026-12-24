export function bdpMB(bwMbps, rttMs) {
  return ((Math.max(0, bwMbps) * 1e6) / 8) * (Math.max(0, rttMs) / 1000) / 1e6;
}
export function tcpCapMbps(bwMbps, winKB, rttMs) {
  const cap = (Math.max(1, winKB) * 1024 * 8) / (Math.max(0.1, rttMs) / 1000) / 1e6;
  return Math.min(Math.max(0, bwMbps), cap);
}
