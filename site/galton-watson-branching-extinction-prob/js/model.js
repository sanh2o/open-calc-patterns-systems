export function compute({ r0, initialSeeds }) {
  const R = Math.max(0.2, Number(r0));
  const m = Math.max(1, Math.round(Number(initialSeeds)));
  let q = 1.0;
  if (R > 1) {
    // Fixed-point iteration q_{k+1} = exp(R*(q_k - 1)) converges cleanly to smallest root in (0,1)
    q = 0.1;
    for (let i = 0; i < 80; i++) q = Math.exp(R * (q - 1));
  }
  const qMulti = Math.pow(q, m);
  const outbreakPct = (1 - qMulti) * 100;
  return { singleExtPct: q * 100, multiExtPct: qMulti * 100, outbreakPct, gen1ZeroPct: Math.exp(-R) * 100 };
}
