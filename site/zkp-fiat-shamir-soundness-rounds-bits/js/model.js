export function compute({ cheatProb, targetBits, bytesPerRound }) {
  const eps = Math.max(0.001, Math.min(0.995, Number(cheatProb)));
  const lam = Math.max(20, Math.min(256, Number(targetBits)));
  const bpr = Math.max(16, Number(bytesPerRound));
  const bitsPerRound = -Math.log2(eps);
  const roundsNeeded = Math.ceil(lam / bitsPerRound);
  const proofKb = (roundsNeeded * bpr) / 1024;
  const cheatAt10 = Math.pow(eps, 10);
  return { bitsPerRound, roundsNeeded, proofKb, cheatAt10 };
}
