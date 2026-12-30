export function compute({ logN = 7, modBits = 16 } = {}) {
  const ln = Math.max(3, Math.min(12, Number.isFinite(Number(logN)) ? Number(logN) : 7));
  const b = Math.max(8, Math.min(60, Number.isFinite(Number(modBits)) ? Number(modBits) : 16));
  const N = Math.pow(10, ln);
  const q = Math.pow(2, b);
  const expCollisions = N / q;
  const probAnyZero = Math.exp(-expCollisions) * 100;
  return { expCollisions, log10Col: Math.log10(Math.max(1e-12, expCollisions)), probCleanPct: probAnyZero, modBits: b };
}
