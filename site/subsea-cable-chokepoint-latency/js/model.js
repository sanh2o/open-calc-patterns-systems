export function fibreRttMs(oneWayKm, { cKmS = 200000, overheadMs = 12 } = {}) {
  const propMs = (2 * oneWayKm / cKmS) * 1000;
  return { oneWayKm, propMs, rttMs: propMs + overheadMs };
}
