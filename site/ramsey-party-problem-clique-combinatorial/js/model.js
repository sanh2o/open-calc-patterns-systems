function binom(n, k) {
  let res = 1;
  for (let i = 1; i <= k; i++) res = res * (n - i + 1) / i;
  return res;
}
export function compute({ cliqueK }) {
  const k = Math.max(2, Math.min(10, Math.round(Number(cliqueK))));
  const erdosLower = Math.ceil(Math.pow(2, k / 2));
  const upperBinom = Math.round(binom(2 * k - 2, k - 1));
  const gapRatio = upperBinom / erdosLower;
  // Number of 2-colorings of K_n for n=upperBinom grows as 2^(n*(n-1)/2)
  const log10Colorings = (upperBinom * (upperBinom - 1) / 2) * Math.log10(2);
  return { erdosLower, upperBinom, gapRatio, log10Colorings };
}
