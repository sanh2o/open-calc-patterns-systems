export function compute({ refillRps, bucketCap, spikeRps, spikeSec }) {
  const r = Math.max(1, Number(refillRps));
  const B = Math.max(1, Number(bucketCap));
  const lam = Math.max(1, Number(spikeRps));
  const dur = Math.max(0.5, Number(spikeSec));
  const totalReq = lam * dur;
  const maxServed = Math.min(totalReq, B + r * dur);
  const rejectedReq = Math.max(0, totalReq - maxServed);
  const rejectPct = totalReq > 0 ? rejectedReq / totalReq : 0;
  const drainSec = lam > r ? B / (lam - r) : 999;
  const rechargeSec = B / r;
  return { maxServed, rejectedReq, rejectPct, drainSec, rechargeSec };
}
