export function compute({ n }) {
  const N = Math.max(1, Math.min(1000, Math.round(Number(n))));
  let exactLn = 0;
  for (let i = 2; i <= N; i++) exactLn += Math.log(i);
  const stirLn = 0.5 * Math.log(2 * Math.PI * N) + N * Math.log(N) - N;
  const stir2Ln = stirLn + Math.log(1 + 1 / (12 * N));
  const relErr1Pct = (1 - Math.exp(stirLn - exactLn)) * 100;
  const relErr2Pct = Math.abs(1 - Math.exp(stir2Ln - exactLn)) * 100;
  const digits = Math.floor(exactLn / Math.LN10) + 1;
  return { relErr1Pct, relErr2Pct, digits, approx1Over12nPct: (1 / (12 * N)) * 100 };
}
