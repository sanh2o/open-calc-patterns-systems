export function compute({ rsaBits, physErrPct }) {
  const n = Math.max(256, Number(rsaBits));
  const p = Math.max(0.0001, Math.min(0.0085, Number(physErrPct) / 100));
  const pTh = 0.01; // ~1% surface-code threshold
  const logicalQubits = 3 * n; // ~2n register + n routing/factory workspace (Gidney-Ekera scale)
  // Effective fault-tolerant spacetime volume scales ~ 0.3 * n^3 * (logicalQubits/3) ~ n^3.5 cycle-cells
  const targetErrPerCycle = 0.01 / (0.3 * Math.pow(n, 3) * 10);
  // Surface code logical error: p_L ~ 0.1 * (p / pTh)^((d+1)/2) <= targetErrPerCycle
  const ratio = p / pTh;
  const rawD = 2 * (Math.log(targetErrPerCycle / 0.1) / Math.log(ratio)) - 1;
  const codeDist = Math.max(3, Math.ceil(rawD / 2) * 2 + 1); // odd code distance >= 3
  const physPerLogical = 2 * codeDist * codeDist;
  const totalPhysM = (logicalQubits * physPerLogical) / 1e6;
  return { logicalQubits, codeDist, physPerLogical, totalPhysM };
}
