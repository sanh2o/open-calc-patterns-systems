export function kalmanFuse(z1, s1, z2, s2) {
  const v1 = s1 * s1, v2 = s2 * s2;
  const K = v1 / (v1 + v2); // weight placed on sensor 2
  const fusedMean = z1 + K * (z2 - z1);
  const fusedVar = (v1 * v2) / (v1 + v2);
  return { K, w1: 1 - K, w2: K, fusedMean, fusedSd: Math.sqrt(fusedVar) };
}
