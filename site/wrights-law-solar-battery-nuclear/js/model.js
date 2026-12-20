export function wrightCost(lrPct, doublings, { baseCost = 100 } = {}) {
  const factor = Math.pow(1 - lrPct / 100, doublings);
  return { lrPct, doublings, cost: baseCost * factor, pctChange: (factor - 1) * 100 };
}
