export function sieveCount(limit) {
  const n = Math.floor(Math.max(2, limit));
  const isP = new Uint8Array(n + 1).fill(1);
  isP[0] = isP[1] = 0;
  for (let p = 2; p * p <= n; p++) if (isP[p]) for (let m = p * p; m <= n; m += p) isP[m] = 0;
  let c = 0;
  for (let i = 2; i <= n; i++) if (isP[i]) c++;
  return c;
}
export function gaussPi(x) {
  return x / Math.log(Math.max(2, x));
}
export function legendrePi(x) {
  return x / Math.max(0.5, Math.log(Math.max(3, x)) - 1);
}
