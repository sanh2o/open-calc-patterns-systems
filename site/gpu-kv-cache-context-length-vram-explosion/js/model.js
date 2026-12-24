export function kvCacheGB(seqTokens, layers = 80, kvHeads = 8, dHead = 128, bytes = 2, batch = 1) {
  return (2 * layers * kvHeads * dHead * Math.max(0, seqTokens) * Math.max(1, batch) * bytes) / 1e9;
}
