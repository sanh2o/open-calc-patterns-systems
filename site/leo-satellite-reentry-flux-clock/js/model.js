export function reentryFlux({ count = 12000, massKg = 750, lifeYr = 5, naturalTDay = 30 } = {}) {
  const totalTDay = (count * massKg) / (lifeYr * 365.25 * 1000);
  const pctOfNatural = (totalTDay / naturalTDay) * 100;
  const tonsYr = totalTDay * 365.25;
  return { totalTDay, tonsYr, pctOfNatural, alTDay: totalTDay * 0.30 };
}
