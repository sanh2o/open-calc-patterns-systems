export function compute({ occPct, pcPct, dim }) {
  const p = Math.max(0.01, Math.min(0.999, Number(occPct) / 100));
  const pc = Math.max(0.10, Math.min(0.85, Number(pcPct) / 100));
  const d = Number(dim) >= 3 ? 3 : 2;
  // Exact 2D universal exponents (beta = 5/36, nu = 4/3); 3D numerical universal exponents (beta = 0.418, nu = 0.875)
  const beta = d === 2 ? 5 / 36 : 0.418;
  const nu = d === 2 ? 4 / 3 : 0.875;
  const marginPct = (p - pc) * 100;
  const spanProb = p <= pc ? 0 : Math.pow((p - pc) / (1 - pc), beta);
  const gap = Math.max(0.005, Math.abs(p - pc));
  const corrLen = Math.pow(gap, -nu); // dimensionless cluster correlation length xi ~ |p - pc|^-nu
  return { beta, nu, marginPct, spanProb, corrLen };
}
