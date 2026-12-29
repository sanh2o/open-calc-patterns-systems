export function compute({ rttMs, lossPer10k, mssBytes }) {
  const rttSec = Math.max(0.0005, Number(rttMs) / 1000);
  const p = Math.max(1e-7, Number(lossPer10k) / 10000);
  const mss = Math.max(536, Number(mssBytes));
  const c = Math.sqrt(1.5); // exact AIMD sawtooth constant sqrt(3/2) ≈ 1.22474
  const bwMbps = (((mss * 8) / rttSec) * (c / Math.sqrt(p))) / 1e6;
  const avgCwndPkts = c / Math.sqrt(p);
  const util1Gbps = Math.min(1, bwMbps / 1000);
  const lossPctVal = p;
  return { bwMbps, avgCwndPkts, util1Gbps, lossPctVal };
}
