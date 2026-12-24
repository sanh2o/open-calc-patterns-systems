export function toGray(n) { return n ^ (n >> 1); }
export function popcount(x) {
  let c = 0, v = x >>> 0;
  while (v) { c += v & 1; v >>>= 1; }
  return c;
}
export function binFlips(n) { return popcount(n ^ ((n + 1) & 255)); }
export function grayFlips(n) { return popcount(toGray(n) ^ toGray((n + 1) & 255)); }
