export function compute({ nodes = 100 } = {}) {
  const N = Math.max(4, Math.min(2000, Math.round(Number.isFinite(Number(nodes)) ? Number(nodes) : 100)));
  // Exact 2 all-to-all phases in PBFT (prepare + commit): 2 * N^2
  const pbftMsgs = 2 * N * N;
  // HotStuff 4 phases (prepare, pre-commit, commit, decide) star to/from leader: 8 * N
  const hotstuffMsgs = 8 * N;
  const slashMult = pbftMsgs / hotstuffMsgs; // exact N / 4!
  return { pbftMsgs, hotstuffMsgs, slashMult, log10Pbft: Math.log10(pbftMsgs), maxByzantine: Math.floor((N - 1) / 3) };
}
