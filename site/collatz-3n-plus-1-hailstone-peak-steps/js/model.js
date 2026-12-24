export function collatzSeq(n0, maxSteps = 500) {
  let n = Math.max(1, Math.round(n0));
  const out = [n];
  for (let i = 0; i < maxSteps && n !== 1; i++) {
    n = n % 2 === 0 ? n / 2 : 3 * n + 1;
    out.push(n);
  }
  return out;
}
export function collatzStats(n0) {
  const seq = collatzSeq(n0);
  return { steps: seq.length - 1, peak: Math.max(...seq), ratio: Math.max(...seq) / Math.max(1, n0) };
}
