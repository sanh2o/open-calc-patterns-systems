function nakamotoProb(q, z) {
  if (q >= 0.5) return 1.0;
  const p = 1 - q;
  const lambda = (z * q) / p;
  let sum = 0;
  let pois = Math.exp(-lambda);
  for (let k = 0; k <= z; k++) {
    if (k > 0) pois *= lambda / k;
    sum += pois * (1 - Math.pow(q / p, z - k));
  }
  return Math.max(0, Math.min(1, 1 - sum));
}
export function compute({ attackerPct, confirmsZ }) {
  const q = Math.max(0.01, Math.min(0.499, Number(attackerPct) / 100));
  const z = Math.max(1, Math.min(100, Math.round(Number(confirmsZ))));
  const attackProb = nakamotoProb(q, z);
  const safeProb = 1 - attackProb;
  let zFor01Pct = 1;
  while (zFor01Pct < 500 && nakamotoProb(q, zFor01Pct) >= 0.001) zFor01Pct++;
  const waitMin = z * 10; // 10-minute Bitcoin block interval
  return { attackProb, safeProb, zFor01Pct, waitMin };
}
