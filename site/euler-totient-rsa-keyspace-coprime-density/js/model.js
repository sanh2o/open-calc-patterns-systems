export function totient(n) {
  let result = n, m = n;
  for (let p = 2; p * p <= m; p++) {
    if (m % p === 0) {
      while (m % p === 0) m = Math.floor(m / p);
      result -= Math.floor(result / p);
    }
  }
  if (m > 1) result -= Math.floor(result / m);
  return result;
}
export function compute({ n }) {
  const N = Math.max(2, Math.min(5000, Math.round(Number(n))));
  const phiN = totient(N);
  const coprimeFracN = phiN / N;
  // Exact fraction of coprime pairs (a, b) with 1 <= a, b <= N: (2 * sum_{k=1..N} phi(k) - 1) / N^2
  let sumPhi = 0;
  for (let k = 1; k <= N; k++) sumPhi += totient(k);
  const empCoprimeDensity = (2 * sumPhi - 1) / (N * N);
  const exact6OverPi2 = 6 / (Math.PI * Math.PI);
  const piEstimate = Math.sqrt(6 / empCoprimeDensity);
  return { phiN, coprimeFracN, empCoprimeDensity, exact6OverPi2, piEstimate };
}
