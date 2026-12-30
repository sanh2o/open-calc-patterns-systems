export function compute({ winPct = 49.0, startChips = 50, targetChips = 100 } = {}) {
  const p = Math.max(0.35, Math.min(0.65, (Number.isFinite(Number(winPct)) ? Number(winPct) : 49.0) / 100));
  const q = 1 - p;
  const i = Math.max(1, Math.round(Number.isFinite(Number(startChips)) ? Number(startChips) : 50));
  const N = Math.max(i + 1, Math.round(Number.isFinite(Number(targetChips)) ? Number(targetChips) : 100));
  let winProb = 0;
  if (Math.abs(p - 0.5) < 1e-9) {
    winProb = i / N;
  } else {
    const r = q / p;
    const num = Math.pow(r, i) - 1;
    const den = Math.pow(r, N) - 1;
    winProb = Number.isFinite(den) ? num / den : 0;
  }
  winProb = Math.max(0, Math.min(1, winProb));
  return { bustPct: (1 - winProb) * 100, winGoalPct: winProb * 100, houseEdgePp: (q - p) * 100 };
}
