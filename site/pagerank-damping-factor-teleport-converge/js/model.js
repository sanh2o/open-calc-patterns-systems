// 5-node toy directed graph: 0->1,2; 1->2; 2->0; 3->2,4; 4->0,2
export const ADJ = [
  [1, 2],
  [2],
  [0],
  [2, 4],
  [0, 2],
];
export function pagerank(d = 0.85, iters = 60, adj = ADJ) {
  const n = adj.length;
  let r = Array(n).fill(1 / n);
  for (let k = 0; k < iters; k++) {
    const next = Array(n).fill((1 - d) / n);
    for (let u = 0; u < n; u++) {
      const outs = adj[u];
      const share = (d * r[u]) / outs.length;
      for (const v of outs) next[v] += share;
    }
    r = next;
  }
  return r;
}
export function itersForTol(d, tol = 1e-3) {
  return Math.ceil(Math.log(tol) / Math.log(Math.max(0.01, Math.min(0.999, d))));
}
