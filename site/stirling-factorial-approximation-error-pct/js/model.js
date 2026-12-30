export function compute({ n = 10 } = {}) {
  const N = Math.max(1, Math.min(100, Math.round(Number.isFinite(Number(n)) ? Number(n) : 10)));
  let lnExact = 0;
  for (let i = 2; i <= N; i++) lnExact += Math.log(i);
  const lnStirl = 0.5 * Math.log(2 * Math.PI * N) + N * Math.log(N / Math.E);
  const ratio = Math.exp(lnStirl - lnExact);
  const errPct = (1 - ratio) * 100;
  const asympPct = (1 / (12 * N)) * 100;
  return { errPct, asympPct, log10Fact: lnExact / Math.LN10 };
}
