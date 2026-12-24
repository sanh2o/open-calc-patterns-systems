export const GM = 3.986004418e14, R_EARTH = 6371000, C = 299792458;
export function relOffsetsUsPerDay(altKm) {
  const r = R_EARTH + Math.max(100, altKm) * 1000;
  const srFrac = -GM / (2 * r * C * C);
  const grFrac = (GM / (C * C)) * (1 / R_EARTH - 1 / r);
  const srUs = srFrac * 86400e6;
  const grUs = grFrac * 86400e6;
  const netUs = srUs + grUs;
  const driftKm = (Math.abs(netUs) * 1e-6 * C) / 1000;
  return { srUs, grUs, netUs, driftKm };
}
