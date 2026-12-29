export function compute({ serversN, avgLoad, choicesD }) {
  const n = Math.max(50, Number(serversN));
  const alpha = Math.max(5, Number(avgLoad));
  const d = Math.max(1, Math.min(8, Math.round(Number(choicesD))));
  const gap1 = Math.sqrt(2 * alpha * Math.log(n)); // Raab-Steger heavily-loaded d=1 gap
  const gapD = d === 1 ? gap1 : Math.log(Math.log(n)) / Math.log(d) + 1.0; // Berenbrink et al. (2006)
  const hottestLoad = alpha + gapD;
  const overloadPct = gapD / alpha;
  const gapReduction = gap1 / gapD;
  return { gap1, gapD, hottestLoad, overloadPct, gapReduction };
}
