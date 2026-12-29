export function compute({ keyBits, clockGhz, log10Chips }) {
  const b = Math.max(32, Math.min(256, Number(keyBits)));
  const ghz = Math.max(0.001, Number(clockGhz));
  const pExp = Math.max(0, Math.min(12, Number(log10Chips)));
  const effSecBits = b / 2;
  const opsPerYrLog10 = Math.log10(ghz * 1e9 * 365.25 * 86400);
  const classicalLog10Ops = (b - 1) * Math.log10(2);
  const groverLog10Ops = Math.log10(Math.PI / 4) + (b / 2) * Math.log10(2);
  // Zalka (1999): P parallel quantum processors cut Grover depth by only sqrt(P) = 0.5*pExp!
  const groverLog10Years = groverLog10Ops - 0.5 * pExp - opsPerYrLog10;
  const classicalLog10Years = classicalLog10Ops - pExp - opsPerYrLog10;
  const speedupLog10 = classicalLog10Years - groverLog10Years;
  return { effSecBits, groverLog10Ops, groverLog10Years, classicalLog10Years, speedupLog10 };
}
