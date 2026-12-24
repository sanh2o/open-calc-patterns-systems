export function hamming(r) {
  const n = Math.pow(2, r) - 1;
  const k = n - r;
  return { r, n, k, ohPct: (r / n) * 100, effPct: (k / n) * 100 };
}
