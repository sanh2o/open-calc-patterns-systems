export function compute({ limbsN, overheadC }) {
  const n = Math.max(8, Number(limbsN));
  const c = Math.max(1, Number(overheadC));
  const expK = Math.log2(3); // ~1.5849625
  const schoolOps = n * n;
  const karatOps = c * Math.pow(n, expK);
  const speedup = schoolOps / karatOps;
  const crossoverN = Math.ceil(Math.pow(c, 1 / (2 - expK)));
  return { schoolOps, karatOps, speedup, crossoverN };
}
