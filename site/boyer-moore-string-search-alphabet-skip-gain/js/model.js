export function compute({ patternLenM, alphabetSigma }) {
  const M = Math.max(2, Math.round(Number(patternLenM)));
  const sig = Math.max(2, Number(alphabetSigma));
  // Expected Horspool/BM bad-character shift: if char not in M-1 pattern chars, jump M
  const pNotInPat = Math.pow(1 - 1 / sig, M - 1);
  const avgSkip = Math.max(1, pNotInPat * M + (1 - pNotInPat) * (sig / Math.max(1, 1 + sig / M)) * 0.65);
  const boundedSkip = Math.min(M, avgSkip);
  const pctInspected = (1 / boundedSkip) * 100;
  return { avgSkip: boundedSkip, pNotInPatPct: pNotInPat * 100, pctInspected, speedupVsNaive: boundedSkip };
}
