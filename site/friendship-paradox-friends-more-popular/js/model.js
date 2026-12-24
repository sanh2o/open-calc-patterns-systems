export function avgFriendDegree(mu, sigma) {
  const m = Math.max(1e-6, mu);
  return m + (sigma * sigma) / m;
}
export function paradoxRatio(mu, sigma) {
  return avgFriendDegree(mu, sigma) / Math.max(1e-6, mu);
}
