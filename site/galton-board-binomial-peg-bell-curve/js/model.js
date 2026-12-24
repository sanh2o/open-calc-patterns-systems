function comb(n, k) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
  return r;
}
export function binomDist(n, p = 0.5) {
  const out = [];
  for (let k = 0; k <= n; k++) out.push(comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k));
  return out;
}
export function simGalton(n, p = 0.5, beads = 2000) {
  const bins = new Array(n + 1).fill(0);
  let s = 314159265;
  const rng = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
  for (let b = 0; b < beads; b++) {
    let k = 0;
    for (let i = 0; i < n; i++) if (rng() < p) k++;
    bins[k]++;
  }
  return bins.map(c => c / beads);
}
