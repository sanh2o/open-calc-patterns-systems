export const MW_VOL_LY3 = Math.PI * 50000 * 50000 * 1000;
export function drakeN({ R, fp, ne, fl, fi, fc, L }) {
  return R * fp * ne * fl * fi * fc * L;
}
export function neighborDistLy(N) {
  return N > 0 ? Math.pow(MW_VOL_LY3 / N, 1 / 3) : Infinity;
}
