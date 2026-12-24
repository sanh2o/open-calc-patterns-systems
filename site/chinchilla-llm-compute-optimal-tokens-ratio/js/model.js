export function chinchillaTokensT(paramsB) {
  return (20 * paramsB) / 1000;
}
export function trainFlops(paramsB, tokensT) {
  return 6 * paramsB * 1e9 * tokensT * 1e12;
}
export function h100GpuDays(paramsB, tokensT, mfu = 0.40) {
  const sustained = 989e12 * Math.max(0.1, mfu);
  return trainFlops(paramsB, tokensT) / (sustained * 86400);
}
