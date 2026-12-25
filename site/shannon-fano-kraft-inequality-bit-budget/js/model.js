export function kraftSum(lengths) {
  return lengths.reduce((s, L) => s + Math.pow(2, -L), 0);
}
export function shannonEntropy(probs) {
  let h = 0;
  for (const p of probs) if (p > 0) h -= p * Math.log2(p);
  return h === 0 ? 0 : h;
}
export function expectedLength(probs, lengths) {
  let sum = 0;
  for (let i = 0; i < probs.length; i++) sum += probs[i] * lengths[i];
  return sum;
}
