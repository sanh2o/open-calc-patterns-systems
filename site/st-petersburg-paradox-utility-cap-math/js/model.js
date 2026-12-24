export function linearEV(maxFlips) {
  return Math.max(1, Math.round(maxFlips));
}
export function logUtilityCE(wealth, maxFlips = 40) {
  const W0 = Math.max(1, wealth);
  const K = Math.max(1, Math.min(60, Math.round(maxFlips)));
  let eu = 0;
  for (let n = 1; n <= K; n++) {
    eu += Math.pow(2, -n) * Math.log(W0 + Math.pow(2, n));
  }
  eu += Math.pow(2, -K) * Math.log(W0);
  return Math.exp(eu) - W0;
}
