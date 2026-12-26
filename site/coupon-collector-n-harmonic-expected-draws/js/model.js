export function harmonic(n) {
  let h = 0;
  for (let i = 1; i <= n; i++) h += 1 / i;
  return h;
}
export function expectedDraws(n) {
  return n * harmonic(n);
}
export function expectedFirstHalf(n) {
  let s = 0;
  const half = Math.floor(n / 2);
  for (let k = 0; k < half; k++) s += n / (n - k);
  return s;
}
export function stdDraws(n) {
  let v = 0;
  for (let i = 1; i <= n; i++) v += (n * n) / (i * i) - n / i;
  return Math.sqrt(Math.max(0, v));
}
