export function conwayL(a, b) {
  const n = a.length;
  let val = 0;
  for (let k = 1; k <= n; k++) {
    if (a.slice(n - k) === b.slice(0, k)) val += (1 << (k - 1));
  }
  return val;
}
export function pBBeatsA(a, b) {
  const num = conwayL(a, a) - conwayL(a, b);
  const den = num + conwayL(b, b) - conwayL(b, a);
  return den === 0 ? 0.5 : num / den;
}
export function simPenney(a, b, trials = 2000) {
  let s = 123456789, bw = 0;
  const rng = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
  for (let i = 0; i < trials; i++) {
    let tail = '';
    for (let t = 0; t < 200; t++) {
      tail = (tail + (rng() < 0.5 ? 'H' : 'T')).slice(-3);
      if (tail === a) break;
      if (tail === b) { bw++; break; }
    }
  }
  return bw / trials;
}
