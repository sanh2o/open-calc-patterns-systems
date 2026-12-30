export function compute({ maxZerosR, hashRegsM }) {
  const R = Math.max(4, Math.min(36, Number(maxZerosR)));
  const M = Math.max(1, Number(hashRegsM));
  const phi = 0.77351; // Flajolet-Martin correction factor
  const estN = Math.pow(2, R) / phi;
  const estMillions = estN / 1e6;
  const relErrPct = (0.78 / Math.sqrt(M)) * 100; // FM stochastic averaging std err
  const ramBytes = Math.ceil(M * 1); // 1 byte/register generous
  return { estN, estMillions, relErrPct, ramBytes };
}
