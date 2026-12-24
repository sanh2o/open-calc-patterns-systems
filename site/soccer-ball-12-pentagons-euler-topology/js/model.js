export function fullerene(h) {
  const hx = Math.max(0, Math.round(h));
  const P = 12, F = P + hx, E = 30 + 3 * hx, V = 20 + 2 * hx;
  return { P, h: hx, F, E, V, euler: V - E + F };
}
