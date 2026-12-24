export function expectedFlips(gb, months, ratePerGbMo = 0.002, altFactor = 1) {
  return Math.max(0, gb) * Math.max(0, months) * Math.max(0, ratePerGbMo) * Math.max(0.1, altFactor);
}
export function probAtLeastOne(lambda) {
  return 1 - Math.exp(-Math.max(0, lambda));
}
export function mtbfMonths(gb, ratePerGbMo = 0.002, altFactor = 1) {
  const rate = gb * ratePerGbMo * altFactor;
  return rate > 0 ? 1 / rate : Infinity;
}
