export function simpsonSummary(rA, rB) {
  const xA = rA.xa / rA.xn, yA = rA.ya / rA.yn;
  const xB = rB.xa / rB.xn, yB = rB.ya / rB.yn;
  const xPool = (rA.xa + rB.xa) / (rA.xn + rB.xn);
  const yPool = (rA.ya + rB.ya) / (rA.yn + rB.yn);
  const paradox = (yA > xA && yB > xB && xPool > yPool) || (xA > yA && xB > yB && yPool > xPool);
  return { xA, yA, xB, yB, xPool, yPool, paradox };
}
