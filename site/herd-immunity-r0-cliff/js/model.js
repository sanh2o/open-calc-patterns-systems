export function sirThreshold(r0, { eff = 1.0 } = {}) {
  const hitPct = r0 <= 1 ? 0 : (1 - 1 / r0) * 100;
  const covPct = eff > 0 ? hitPct / eff : Infinity;
  return { r0, eff, hitPct, covPct, reachable: covPct <= 100 };
}
