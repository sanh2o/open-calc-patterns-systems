export function compute({ burstMs = 25, normalMs = 8, gapMs = 10 } = {}) {
  const B = Math.max(5, Number.isFinite(Number(burstMs)) ? Number(burstMs) : 25);
  const S = Math.max(1, Number.isFinite(Number(normalMs)) ? Number(normalMs) : 8);
  const A = Math.max(S + 0.5, Number.isFinite(Number(gapMs)) ? Number(gapMs) : 10);
  const drainPerJob = A - S;
  let w = Math.max(0, B - A);
  let totalWait = w, impacted = w > 0 ? 1 : 0;
  let guard = 0;
  while (w > 0 && guard < 500) {
    w = Math.max(0, w - drainPerJob);
    if (w > 0) { totalWait += w; impacted++; }
    guard++;
  }
  const ampRatio = B > A ? totalWait / (B - A) : 0;
  return { firstWaitMs: Math.max(0, B - A), totalWaitMs: totalWait, impactedJobs: impacted, ampRatio };
}
