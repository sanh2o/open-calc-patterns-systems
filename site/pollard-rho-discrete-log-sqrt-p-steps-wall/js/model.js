export function compute({ curveBits }) {
  const b = Math.max(32, Math.min(521, Number(curveBits)));
  // E[steps] = sqrt(pi * n / 2) => log2 = 0.5*b + 0.5*log2(pi/2)
  const attackBits = 0.5 * b + 0.5 * Math.log2(Math.PI / 2);
  const log10Ops = attackBits * Math.log10(2);
  // Exascale 1e18 ops/s => 3.15576e25 ops/yr (log10 = 25.4991)
  const log10Years = log10Ops - Math.log10(1e18 * 365.25 * 86400);
  return { attackBits, log10Ops, log10Years, memoryWords: 2 };
}
