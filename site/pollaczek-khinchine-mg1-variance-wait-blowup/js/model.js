export function compute({ utilPct = 80, meanSec = 10, cv = 1.0 } = {}) {
  const rho = Math.max(0.05, Math.min(0.98, (Number.isFinite(Number(utilPct)) ? Number(utilPct) : 80) / 100));
  const es = Math.max(0.5, Number.isFinite(Number(meanSec)) ? Number(meanSec) : 10);
  const c = Math.max(0, Math.min(6, Number.isFinite(Number(cv)) ? Number(cv) : 1.0));
  const varFactor = (1 + c * c) / 2;
  const waitDetSec = (rho / (1 - rho)) * (es / 2);
  const waitSec = waitDetSec * (1 + c * c);
  return { waitSec, waitDetSec, varFactor, multVsDet: 1 + c * c };
}
