export function harmonic(n, s = 1.0) {
  let sum = 0;
  for (let r = 1; r <= n; r++) sum += Math.pow(r, -s);
  return sum;
}
export function zipfCoverage(k, vocab = 10000, s = 1.0) {
  return harmonic(Math.min(k, vocab), s) / harmonic(vocab, s);
}
