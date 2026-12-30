export function compute({ meanP, absTol, confPct }) {
  const p = Math.max(0.002, Math.min(0.5, Number(meanP)));
  const eps = Math.max(0.001, Math.min(0.15, Number(absTol)));
  const delta = Math.max(0.001, Math.min(0.2, 1 - Number(confPct) / 100));
  const lnTerm = Math.log(2 / delta);
  const hoeffdingN = Math.ceil(lnTerm / (2 * eps * eps));
  // Multiplicative Chernoff bound with relative tolerance d = eps / p:
  const rel = eps / p;
  const chernoffN = Math.ceil((3 * lnTerm) / (p * rel * rel));
  // Tighter of the two (additive vs multiplicative)
  const bestN = Math.min(hoeffdingN, chernoffN);
  const savingsMult = hoeffdingN / Math.max(1, chernoffN);
  return { hoeffdingN, chernoffN, bestN, savingsMult };
}
