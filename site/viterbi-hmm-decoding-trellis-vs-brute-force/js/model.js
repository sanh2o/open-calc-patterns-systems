export function compute({ statesS, stepsT }) {
  const S = Math.max(2, Math.round(Number(statesS)));
  const T = Math.max(2, Math.round(Number(stepsT)));
  const viterbiOps = T * S * S;
  const log10Brute = T * Math.log10(S);
  const log10Viterbi = Math.log10(viterbiOps);
  const log10Speedup = log10Brute - log10Viterbi;
  return { viterbiOps, log10Brute, log10Viterbi, log10Speedup };
}
