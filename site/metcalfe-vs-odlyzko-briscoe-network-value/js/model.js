export function compute({ users }) {
  const n = Math.max(10, Number(users));
  // Normalize all three laws to 1.0 at n = 100 baseline
  const sarnoffMult = n / 100;
  const odlyzkoMult = (n * Math.log(n)) / (100 * Math.log(100));
  const metcalfeMult = (n * n) / (100 * 100);
  // Overstatement ratio Metcalfe / Odlyzko normalized to n=100
  const hypeRatio = metcalfeMult / odlyzkoMult;
  // Synergy % gain from merging two equal networks of size n (2n vs 2 * V(n))
  const odlyzkoMergerGain = (2 * n * Math.log(2 * n)) / (2 * n * Math.log(n)) - 1;
  return { sarnoffMult, odlyzkoMult, hypeRatio, odlyzkoMergerGain };
}
