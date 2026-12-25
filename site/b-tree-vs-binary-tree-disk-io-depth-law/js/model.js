export function treeHeight(n, fanout = 2) {
  if (n <= 1) return 1;
  const b = Math.max(2, Math.floor(fanout));
  let h = 0, cap = 1;
  while (cap < n) { cap *= b; h++; }
  return h;
}
export function ioSpeedup(n, fanout = 1000) {
  return treeHeight(n, 2) / treeHeight(n, fanout);
}
