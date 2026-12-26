export function pageRank4Node(d = 0.85, iters = 60) {
  // Small canonical 4-page web graph (adjacency out-links):
  // 0->[1,2], 1->[2], 2->[0], 3->[2]
  const out = [[1, 2], [2], [0], [2]];
  let r = [0.25, 0.25, 0.25, 0.25];
  const base = (1 - d) / 4;
  for (let t = 0; t < iters; t++) {
    const next = [base, base, base, base];
    for (let u = 0; u < 4; u++) {
      const share = (d * r[u]) / out[u].length;
      for (const v of out[u]) next[v] += share;
    }
    r = next;
  }
  return r;
}
export function itersToError(d, tol = 1e-3) {
  return Math.ceil(Math.log(tol) / Math.log(Math.max(1e-6, Math.min(0.9999, d))));
}
