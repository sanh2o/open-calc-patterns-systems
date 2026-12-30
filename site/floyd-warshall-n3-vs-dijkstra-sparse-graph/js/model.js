export function compute({ nodes = 1000, avgDeg = 4 } = {}) {
  const N = Math.max(20, Number.isFinite(Number(nodes)) ? Number(nodes) : 1000);
  const d = Math.max(1, Math.min(N - 1, Number.isFinite(Number(avgDeg)) ? Number(avgDeg) : 4));
  const logN = Math.log2(N);
  const fwOpsM = (N * N * N) / 1e6;
  // N * (E + N) * log2(N) with E = N * d
  const dijkOpsM = (N * N * (d + 1) * logN) / 1e6;
  const fwSpeedup = dijkOpsM / fwOpsM; // >1 means Floyd-Warshall wins
  const dijkSpeedup = fwOpsM / dijkOpsM; // >1 means Dijkstra wins
  return { fwOpsM, dijkOpsM, dijkSpeedup, crossDeg: N / logN - 1 };
}
