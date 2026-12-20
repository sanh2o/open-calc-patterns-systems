export function primacyMetrics(c) {
  const ratio = c.p1 / c.p2;
  const label = ratio >= 3.0 ? 'Primate' : ratio >= 1.7 ? 'Near-Zipf' : 'Polycentric';
  return { ...c, ratio, vsZipf: ratio / 2.0, label };
}
export function zipfPredict(p1, rank, alpha = 1.0) {
  return p1 / Math.pow(rank, alpha);
}
