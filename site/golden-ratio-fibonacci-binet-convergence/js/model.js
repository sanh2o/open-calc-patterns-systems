export const PHI = (1 + Math.sqrt(5)) / 2;
export const PSI = (1 - Math.sqrt(5)) / 2;
export function fibBinet(n) {
  return Math.round((Math.pow(PHI, n) - Math.pow(PSI, n)) / Math.sqrt(5));
}
export function fibIter(n) {
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}
export function binetError(n) {
  return Math.abs(Math.pow(PSI, n) / Math.sqrt(5));
}
