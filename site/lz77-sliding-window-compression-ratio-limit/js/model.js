export function compute({ matchBytes, pointerBits, matchSharePct }) {
  const L = Math.max(1, Number(matchBytes));
  const pBytes = Math.max(1, Number(pointerBits) / 8);
  const f = Math.max(0.1, Math.min(1.0, Number(matchSharePct) / 100));
  const tokenGain = L / pBytes; // ratio on matched portion only
  // Compressed size fraction = (1 - f) + f * (pBytes / L)
  const outFrac = (1 - f) + f * (pBytes / L);
  const overallRatio = 1 / outFrac;
  const savedPct = (1 - outFrac) * 100;
  return { pointerBytes: pBytes, tokenGain, overallRatio, savedPct };
}
