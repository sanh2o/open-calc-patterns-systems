export function logisticIter(r, x0 = 0.2, steps = 40) {
  let x = x0;
  const out = [x];
  for (let i = 0; i < steps; i++) {
    x = r * x * (1 - x);
    out.push(x);
  }
  return out;
}
export function lyapunov(r, x0 = 0.213) {
  let x = x0;
  for (let i = 0; i < 200; i++) x = r * x * (1 - x);
  let sum = 0;
  for (let i = 0; i < 300; i++) {
    const d = Math.abs(r * (1 - 2 * x));
    sum += Math.log(Math.max(1e-12, d));
    x = r * x * (1 - x);
  }
  return sum / 300;
}
