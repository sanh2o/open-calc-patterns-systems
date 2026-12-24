export function diceDist(nDice) {
  const n = Math.max(1, Math.min(8, Math.round(nDice)));
  let dist = [1];
  for (let i = 0; i < n; i++) {
    const next = new Array(dist.length + 5).fill(0);
    for (let j = 0; j < dist.length; j++) {
      for (let face = 0; face < 6; face++) next[j + face] += dist[j] / 6;
    }
    dist = next;
  }
  return dist;
}
export function diceStats(nDice) {
  const n = Math.max(1, nDice);
  return { mean: 3.5 * n, sd: Math.sqrt((35 / 12) * n), meanSd: Math.sqrt(35 / (12 * n)) };
}
