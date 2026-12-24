export function hllStats(p) {
  const m = Math.pow(2, p);
  return { p, m, sePct: (1.04 / Math.sqrt(m)) * 100, kb: (m * 6 / 8) / 1024 };
}
