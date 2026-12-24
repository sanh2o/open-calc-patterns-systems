export function kingmanWait(rho, ca = 1, cs = 1, tau = 1) {
  const r = Math.max(0, Math.min(0.995, rho));
  return (r / (1 - r)) * (0.5 * (ca * ca + cs * cs)) * Math.max(0, tau);
}
