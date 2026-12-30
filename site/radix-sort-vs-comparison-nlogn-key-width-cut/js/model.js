export function compute({ logN = 6, keyBits = 32, radixBits = 8 } = {}) {
  const ln = Math.max(1, Math.min(11, Number.isFinite(Number(logN)) ? Number(logN) : 6));
  const kb = Math.max(8, Math.min(256, Math.round(Number.isFinite(Number(keyBits)) ? Number(keyBits) : 32)));
  const rb = Math.max(4, Math.min(16, Math.round(Number.isFinite(Number(radixBits)) ? Number(radixBits) : 8)));
  const passesD = Math.ceil(kb / rb);
  const log2N = ln * Math.log2(10);
  // Work per item (idealized pass count vs log2N comparisons)
  const radixOpsPerKey = passesD;
  const cmpOpsPerKey = log2N;
  const speedup = cmpOpsPerKey / radixOpsPerKey;
  return { passesD, cmpOpsPerKey, speedup, radixWins: speedup > 1 ? 1 : 0 };
}
