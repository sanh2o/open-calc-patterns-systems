export function ureFailProb(tbRead, log10Ure = -14) {
  const bits = Math.max(0, tbRead) * 8e12;
  const p = Math.pow(10, log10Ure);
  return 1 - Math.exp(-bits * p);
}
