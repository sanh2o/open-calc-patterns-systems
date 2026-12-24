function logFact(n) {
  let s = 0; for (let i = 2; i <= n; i++) s += Math.log(i); return s;
}
export function juryProb(nOdd, p = 0.6) {
  const n = Math.max(1, nOdd % 2 === 0 ? nOdd + 1 : nOdd);
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  const need = (n + 1) / 2, lnN = logFact(n);
  let sum = 0;
  for (let k = need; k <= n; k++) {
    const lnP = lnN - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p);
    sum += Math.exp(lnP);
  }
  return sum;
}
