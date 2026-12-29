export function compute({ fastMs, slowMs, slowPct, utilPct }) {
  const s1 = Math.max(1, Number(fastMs));
  const s2 = Math.max(s1, Number(slowMs));
  const f2 = Math.max(0.005, Math.min(0.5, Number(slowPct) / 100));
  const f1 = 1 - f2;
  const rho = Math.max(0.1, Math.min(0.95, Number(utilPct) / 100));
  const meanS = f1 * s1 + f2 * s2;
  const meanS2 = f1 * s1 * s1 + f2 * s2 * s2;
  const lambda = rho / meanS; // jobs per ms
  const rho1 = lambda * f1 * s1;
  const w0 = 0.5 * lambda * meanS2; // residual service time
  const fifoWaitMs = w0 / (1 - rho);
  const sjfFastWaitMs = w0 / (1 - rho1);
  const sjfSlowWaitMs = w0 / ((1 - rho1) * (1 - rho));
  const sjfMeanWaitMs = f1 * sjfFastWaitMs + f2 * sjfSlowWaitMs;
  const fastSpeedupX = fifoWaitMs / sjfFastWaitMs; // exact (1 - rho1) / (1 - rho)
  const meanCutPct = 1 - sjfMeanWaitMs / fifoWaitMs;
  return { meanS, fifoWaitMs, sjfFastWaitMs, sjfMeanWaitMs, fastSpeedupX, meanCutPct };
}
