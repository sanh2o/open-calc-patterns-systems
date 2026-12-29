export function compute({ roundsK }) {
  const k = Math.max(1, Math.min(100, Math.round(Number(roundsK))));
  const secBits = 2 * k; // 4^-k = 2^(-2k)
  const negLog10Err = k * Math.log10(4); // error <= 10^(-negLog10Err)
  const errProb = Math.pow(0.25, k);
  const catchRatePct = (1 - errProb) * 100;
  return { secBits, negLog10Err, errProb, catchRatePct };
}
