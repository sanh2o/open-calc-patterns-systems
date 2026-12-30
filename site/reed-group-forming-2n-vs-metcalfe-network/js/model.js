export function compute({ nUsers = 20 } = {}) {
  const N = Math.max(2, Math.min(60, Math.round(Number.isFinite(Number(nUsers)) ? Number(nUsers) : 20)));
  const sarnoff = N;
  const metcalfe = (N * (N - 1)) / 2;
  // Exact 2^N - N - 1 subsets of size >= 2
  const reed = Math.pow(2, N) - N - 1;
  return { sarnoff, metcalfe, reed, log10Reed: Math.log10(reed), log10Met: Math.log10(metcalfe) };
}
