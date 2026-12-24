export function bayesPPV(prev, sens = 0.99, spec = 0.99) {
  const tp = sens * prev;
  const fp = (1 - spec) * (1 - prev);
  return tp / Math.max(1e-12, tp + fp);
}
