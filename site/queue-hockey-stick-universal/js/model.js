export function kingmanMult(rho, { ca2 = 1.0, cs2 = 1.0 } = {}) {
  const r = Math.min(0.995, Math.max(0, rho));
  return (r / (1 - r)) * ((ca2 + cs2) / 2);
}
