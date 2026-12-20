export function benfordPct(d) {
  return Math.log10(1 + 1 / d) * 100;
}
export function madScore(obsPct) {
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Math.abs(obsPct[i] - benfordPct(i + 1)) / 100;
  const mad = sum / 9;
  const status = mad < 0.006 ? 'Close conformity' : mad < 0.015 ? 'Acceptable' : 'Non-conforming';
  return { mad, status };
}
