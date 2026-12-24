export function giantShare(c) {
  if (c <= 1) return 0;
  let s = 0.85;
  for (let i = 0; i < 60; i++) s = 1 - Math.exp(-c * s);
  return s;
}
