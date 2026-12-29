export function compute({ nodesN, degreeK, rewirePct }) {
  const N = Math.max(50, Math.round(Number(nodesN)));
  const k = Math.max(4, Math.min(30, Math.round(Number(degreeK))));
  const p = Math.max(0.0001, Math.min(0.999, Number(rewirePct) / 100));
  const c0 = (3 * (k - 2)) / (4 * (k - 1));
  const clustering = c0 * Math.pow(1 - p, 3);
  const cRetained = Math.pow(1 - p, 3);
  const l0 = N / (2 * k);
  const u = (p * k * N) / 2;
  const fu = (4 / Math.sqrt(u * u + 4 * u)) * Math.atanh(Math.sqrt(u / (u + 4)));
  const lRand = Math.log(N) / Math.log(k);
  const pathLen = Math.max(lRand, l0 * fu);
  const pathRetained = pathLen / l0;
  const smallWorldSigma = (clustering / (k / N)) / (pathLen / lRand);
  return { clustering, cRetained, pathLen, pathRetained, smallWorldSigma };
}
