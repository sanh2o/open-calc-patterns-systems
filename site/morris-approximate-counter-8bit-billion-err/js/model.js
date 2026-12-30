export function compute({ baseA = 2.0, expC = 20 } = {}) {
  const a = Math.max(1.02, Math.min(2.5, Number(baseA) || 2.0));
  const c = Math.max(1, Math.min(255, Math.round(Number(expC) || 20)));
  // Unbiased estimate for Morris counter with base a: N_hat = (a^c - 1) / (a - 1)
  const estCount = (Math.pow(a, c) - 1) / (a - 1);
  // Exact relative std dev asymptotic for large c: sqrt((a - 1) / 2)
  const relStdPct = Math.sqrt((a - 1) / 2) * 100;
  const bitsSavedVsInt32 = Math.max(0, 32 - Math.ceil(Math.log2(c + 1)));
  return { estCount, relStdPct, log10Count: Math.log10(Math.max(1, estCount)), bitsSavedVsInt32 };
}
