export function compute({ shards = 20, failPct = 1.0 } = {}) {
  const N = Math.max(1, Math.round(Number(shards) || 20));
  const p = Math.max(0.0001, Math.min(0.2, (Number(failPct) || 1.0) / 100));
  const commitPct = Math.pow(1 - p, N) * 100;
  const abortPct = 100 - commitPct;
  const expAttempts = 100 / Math.max(0.01, commitPct);
  return { commitPct, abortPct, expAttempts, halfLifeShards: Math.log(0.5) / Math.log(1 - p) };
}
