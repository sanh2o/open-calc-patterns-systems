export function kidneySummary(a, b, { smallWeightA = null } = {}) {
  const aSmall = (a.small_ok / a.small_n) * 100;
  const aLarge = (a.large_ok / a.large_n) * 100;
  const bSmall = (b.small_ok / b.small_n) * 100;
  const bLarge = (b.large_ok / b.large_n) * 100;
  const wA = smallWeightA !== null ? smallWeightA : a.small_n / (a.small_n + a.large_n);
  const aAgg = wA * aSmall + (1 - wA) * aLarge;
  const bAgg = (b.small_ok + b.large_ok) / (b.small_n + b.large_n) * 100;
  return { aSmall, aLarge, bSmall, bLarge, aAgg, bAgg, paradox: (aSmall > bSmall && aLarge > bLarge && aAgg < bAgg) };
}
