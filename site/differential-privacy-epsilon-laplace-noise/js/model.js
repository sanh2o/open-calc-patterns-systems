export function compute({ epsilon, queriesK, trueCount }) {
  const eps = Math.max(0.05, Math.min(10, Number(epsilon)));
  const k = Math.max(1, Math.round(Number(queriesK)));
  const n = Math.max(5, Number(trueCount));
  const epsPerQuery = eps / k; // basic sequential composition
  const laplaceB = 1 / epsPerQuery; // sensitivity Δf = 1 for counting queries
  const noiseSd = Math.SQRT2 * laplaceB;
  const err95 = laplaceB * Math.log(20); // exact two-sided 95% Laplace quantile
  const relErr95 = err95 / n;
  const oddsRatioBound = Math.exp(eps); // max multiplicative likelihood shift e^ε
  return { laplaceB, noiseSd, err95, relErr95, oddsRatioBound };
}
