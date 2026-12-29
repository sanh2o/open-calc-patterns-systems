export function compute({ depth, retries, failPct, baseUtilPct }) {
  const d = Math.max(1, Math.round(Number(depth)));
  const R = Math.max(0, Math.round(Number(retries)));
  const p = Math.max(0, Math.min(0.999, Number(failPct) / 100));
  const rho0 = Math.max(0.05, Number(baseUtilPct) / 100);
  // Single-hop expected attempts = 1 + p + p^2 + ... + p^R = (1 - p^(R+1)) / (1 - p)
  const hopMult = p < 1e-9 ? 1.0 : (1 - Math.pow(p, R + 1)) / (1 - p);
  const expCascadeMult = Math.pow(hopMult, d);
  const worstCaseMult = Math.pow(R + 1, d);
  const effUtil = rho0 * expCascadeMult; // > 1.0 = metastable saturation cliff
  return { hopMult, expCascadeMult, worstCaseMult, effUtil };
}
