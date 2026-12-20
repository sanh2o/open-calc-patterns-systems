export function giantComponent(fPct, { mode = 'random' } = {}) {
  const f = Math.min(0.99, Math.max(0, fPct / 100));
  if (mode === 'hub') {
    const fc = 0.08;
    const sf = f >= fc ? Math.max(0, 0.05 * Math.exp(-10 * (f - fc))) : Math.max(0, 1 - Math.pow(f / fc, 0.75) * 0.95);
    return { fPct, sfPct: sf * 100, erPct: Math.max(0, (1 - f / 0.55) * 100) };
  }
  const sf = Math.max(0, (1 - f) * 100 * Math.pow(1 - f * 0.35, 0.5));
  const er = f >= 0.45 ? 0 : Math.max(0, (1 - f / 0.45) * 100);
  return { fPct, sfPct: sf, erPct: er };
}
