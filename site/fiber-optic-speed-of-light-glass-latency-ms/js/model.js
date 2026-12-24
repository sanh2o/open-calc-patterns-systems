const C_KM_MS = 299.792458;
export function vacuumRttMs(distKm) {
  return (2 * Math.max(0, distKm)) / C_KM_MS;
}
export function fiberRttMs(distKm, detour = 1.0, n = 1.468) {
  return (2 * Math.max(0, distKm) * detour * n) / C_KM_MS;
}
