export function compute({ subA = 7, divB = 2, workD = 2 } = {}) {
  const a = Math.max(1, Number.isFinite(Number(subA)) ? Number(subA) : 7);
  const b = Math.max(2, Number.isFinite(Number(divB)) ? Number(divB) : 2);
  const d = Math.max(0, Number.isFinite(Number(workD)) ? Number(workD) : 2);
  const critExp = Math.log(a) / Math.log(b);
  const finalExp = Math.max(critExp, d);
  const caseNum = Math.abs(critExp - d) < 1e-6 ? 2 : critExp > d ? 1 : 3;
  const opsAt1k = Math.pow(1024, finalExp) * (caseNum === 2 ? 10 : 1);
  return { critExp, finalExp, caseNum, log10Ops1k: Math.log10(Math.max(1, opsAt1k)) };
}
