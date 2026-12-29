export function compute({ nRep, rQuor, wQuor }) {
  const N = Math.max(2, Math.round(Number(nRep)));
  const R = Math.max(1, Math.min(N, Math.round(Number(rQuor))));
  const W = Math.max(1, Math.min(N, Math.round(Number(wQuor))));
  const minOverlap = R + W - N;
  const strongOverlap = minOverlap >= 1 ? 1 : 0;
  const readFaultTol = N - R;
  const writeFaultTol = N - W;
  const minFaultTol = Math.min(readFaultTol, writeFaultTol);
  return { minOverlap, strongOverlap, readFaultTol, writeFaultTol, minFaultTol };
}
