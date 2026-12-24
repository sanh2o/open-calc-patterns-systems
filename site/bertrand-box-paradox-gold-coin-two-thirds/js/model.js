export function pSecondGold(nGG = 1, nGS = 1) {
  const num = 2 * Math.max(0, nGG);
  const den = num + Math.max(0, nGS);
  return den === 0 ? 0 : num / den;
}
export function simulateBertrand(trials = 6000, nGG = 1, nGS = 1, nSS = 1) {
  let sawG = 0, bothG = 0;
  let s = 2463534242;
  const rng = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
  const totalBoxes = nGG + nGS + nSS;
  for (let i = 0; i < trials; i++) {
    const b = Math.floor(rng() * totalBoxes);
    const c = rng() < 0.5 ? 0 : 1;
    if (b < nGG) { sawG++; bothG++; }
    else if (b < nGG + nGS && c === 0) { sawG++; }
  }
  return sawG === 0 ? 0 : bothG / sawG;
}
