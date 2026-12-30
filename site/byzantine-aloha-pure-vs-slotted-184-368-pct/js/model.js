export function compute({ loadG = 0.5 } = {}) {
  const G = Math.max(0.05, Math.min(6.0, Number.isFinite(Number(loadG)) ? Number(loadG) : 0.5));
  const purePct = G * Math.exp(-2 * G) * 100;
  const slotPct = G * Math.exp(-G) * 100;
  const slotGainMult = slotPct / purePct; // exact exp(G)!
  return { purePct, slotPct, slotGainMult, collidePct: (1 - Math.exp(-2 * G)) * 100 };
}
