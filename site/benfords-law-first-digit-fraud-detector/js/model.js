export function benfordP(d) {
  return Math.log10(1 + 1 / d);
}
export function benfordMAD(obsProbs) {
  let s = 0;
  for (let d = 1; d <= 9; d++) s += Math.abs(obsProbs[d - 1] - benfordP(d));
  return s / 9;
}
