export function compute({ logRows = 8, fanout = 200 } = {}) {
  const N = Math.pow(10, Math.max(2, Math.min(12, Number(logRows) || 8)));
  const M = Math.max(4, Math.min(2000, Math.round(Number(fanout) || 200)));
  const bplusDepth = Math.max(1, Math.ceil(Math.log(N) / Math.log(M)));
  const bstDepth = Math.ceil(Math.log2(N));
  const speedup = bstDepth / bplusDepth;
  const maxKeysAtDepth = Math.pow(M, bplusDepth);
  return { bplusDepth, bstDepth, speedup, maxKeysAtDepth };
}
