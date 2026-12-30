export function compute({ orderM = 5 } = {}) {
  const m = Math.max(2, Math.min(10, Math.round(Number.isFinite(Number(orderM)) ? Number(orderM) : 5)));
  const n = Math.pow(2, m);
  const k = m + 1;
  const dist = n / 2;
  const fixBits = Math.floor((dist - 1) / 2);
  const ratePct = (k / n) * 100;
  return { n, k, dist, fixBits, ratePct, maxErrPct: (fixBits / n) * 100 };
}
