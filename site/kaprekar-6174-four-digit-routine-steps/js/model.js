export function kaprekarStep(n) {
  const s = String(Math.max(0, Math.min(9999, Math.round(n)))).padStart(4, '0');
  const asc = s.split('').sort().join('');
  const desc = s.split('').sort().reverse().join('');
  return Number(desc) - Number(asc);
}
export function kaprekarSeq(n) {
  let cur = Math.round(n);
  const seq = [cur];
  for (let i = 0; i < 10 && cur !== 6174 && cur !== 0; i++) {
    cur = kaprekarStep(cur);
    seq.push(cur);
  }
  return seq;
}
export function kaprekarHist() {
  const counts = new Array(8).fill(0);
  let total = 0, sumSteps = 0;
  for (let n = 0; n <= 9999; n++) {
    if (n % 1111 === 0) continue;
    const st = kaprekarSeq(n).length - 1;
    counts[st]++;
    total++;
    sumSteps += st;
  }
  return { counts, total, avg: sumSteps / total };
}
