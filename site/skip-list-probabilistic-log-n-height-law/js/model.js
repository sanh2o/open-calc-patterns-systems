export function avgPointersPerNode(p) {
  return 1 / (1 - p);
}
export function expectedMaxHeight(n, p, maxCap = 64) {
  let e = 0;
  for (let k = 0; k < maxCap; k++) {
    const pk = Math.pow(p, k);
    e += 1 - Math.pow(1 - pk, n);
  }
  return e;
}
export function approxSearchSteps(n, p) {
  return (1 / p) * (Math.log(n) / Math.log(1 / p));
}
