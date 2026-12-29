export function compute({ fanoutN, singleTailPct, hedgeCopies }) {
  const N = Math.max(1, Math.round(Number(fanoutN)));
  const q1 = Math.max(0.0001, Math.min(0.25, Number(singleTailPct) / 100));
  const h = Math.max(1, Math.min(3, Math.round(Number(hedgeCopies))));
  const unhedgedSlow = 1 - Math.pow(1 - q1, N);
  const qEff = Math.pow(q1, h);
  const hedgedSlow = 1 - Math.pow(1 - qEff, N);
  const fastUserProb = 1 - hedgedSlow;
  const riskCutFactor = unhedgedSlow / Math.max(1e-9, hedgedSlow);
  return { unhedgedSlow, hedgedSlow, fastUserProb, riskCutFactor };
}
