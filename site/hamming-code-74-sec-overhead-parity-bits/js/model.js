export function compute({ parityR = 3 } = {}) {
  const r = Math.max(2, Math.min(12, Math.round(Number.isFinite(Number(parityR)) ? Number(parityR) : 3)));
  const totalBits = Math.pow(2, r) - 1;
  const dataBits = totalBits - r;
  const ratePct = (dataBits / totalBits) * 100;
  const overheadPct = (r / totalBits) * 100;
  return { totalBits, dataBits, ratePct, overheadPct };
}
