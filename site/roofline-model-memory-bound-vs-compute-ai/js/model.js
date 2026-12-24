export function rooflineTflops(ai, peakTflops = 989, bwTBps = 3.35) {
  return Math.min(peakTflops, bwTBps * Math.max(0, ai));
}
export function ridgeAI(peakTflops = 989, bwTBps = 3.35) {
  return peakTflops / Math.max(0.1, bwTBps);
}
export function utilPct(ai, peakTflops = 989, bwTBps = 3.35) {
  return (rooflineTflops(ai, peakTflops, bwTBps) / peakTflops) * 100;
}
