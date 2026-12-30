export function compute({ crcBits = 32, burstBits = 64 } = {}) {
  const r = Math.max(4, Math.min(64, Math.round(Number(crcBits) || 32)));
  const b = Math.max(1, Math.min(256, Math.round(Number(burstBits) || 64)));
  // Exact theorem: burst length <= r is ALWAYS detected (0 escape prob).
  // Burst length === r+1 escapes at 2^(-(r-1)); burst > r+1 escapes at 2^(-r).
  const guaranteed = b <= r ? 1 : 0;
  const escapeLog2 = b <= r ? -Infinity : (b === r + 1 ? -(r - 1) : -r);
  const escapeProb = guaranteed ? 0 : Math.pow(2, escapeLog2);
  const escapesPerBillion = escapeProb * 1e9;
  const invOdds = guaranteed ? Infinity : Math.pow(2, -escapeLog2);
  return { guaranteed, escapeProb, escapesPerBillion, invOdds: guaranteed ? 0 : invOdds, log10Inv: guaranteed ? 0 : -escapeLog2 * Math.log10(2) };
}
