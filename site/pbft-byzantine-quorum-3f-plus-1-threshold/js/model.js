export function compute({ faultsF }) {
  const f = Math.max(1, Math.round(Number(faultsF)));
  const minBftNodes = 3 * f + 1;
  const minCrashNodes = 2 * f + 1;
  const quorumSize = 2 * f + 1;
  // Minimum honest nodes in intersection of any two quorums: (2*quorum - n) - f = (f + 1) - f = 1
  const overlapSize = 2 * quorumSize - minBftNodes;
  // PBFT 2 all-to-all voting phases (prepare + commit): 2 * n * (n - 1) messages
  const pbftMsgs = 2 * minBftNodes * (minBftNodes - 1);
  return { minBftNodes, minCrashNodes, quorumSize, overlapSize, pbftMsgs };
}
