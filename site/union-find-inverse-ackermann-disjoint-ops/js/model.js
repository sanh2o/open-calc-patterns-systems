function invAckLog10(logN) {
  // Exact Tarjan threshold values for Ackermann tower:
  // a <= 1 for n<=3, 2 for n<=7, 3 for n<=2047 (~3.31), 4 for n <= 2^(2^...65536) (~10^19728)
  if (logN <= 0.48) return 1;
  if (logN <= 0.85) return 2;
  if (logN <= 3.31) return 3;
  return 4; // true for every n up to ~10^19728!
}
export function compute({ logN = 9 } = {}) {
  const ln = Math.max(1, Math.min(80, Number(logN) || 9));
  const alphaN = invAckLog10(ln);
  const log2N = ln * Math.log2(10);
  const speedupVsLog = log2N / alphaN;
  return { alphaN, log2N, speedupVsLog, towerRatio: log2N - alphaN };
}
