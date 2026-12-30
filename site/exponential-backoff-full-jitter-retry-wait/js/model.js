export function compute({ retries = 8, baseMs = 100, capMs = 30000 } = {}) {
  const kMax = Math.max(1, Math.min(15, Math.round(Number(retries) || 8)));
  const b = Math.max(20, Number(baseMs) || 100);
  const cap = Math.max(b, Number(capMs) || 30000);
  let totalDetMs = 0, lastWaitMs = 0;
  for (let i = 0; i < kMax; i++) {
    lastWaitMs = Math.min(cap, b * Math.pow(2, i));
    totalDetMs += lastWaitMs;
  }
  const totalDetSec = totalDetMs / 1000;
  const jitterAvgSec = totalDetSec / 2;
  return { totalDetSec, jitterAvgSec, lastWaitSec: lastWaitMs / 1000, spikeReductionPct: 50 };
}
