export function compute({ epsPct, deltaPct, streamM }) {
  const eps = Math.max(0.00005, Number(epsPct) / 100);
  const delta = Math.max(1e-6, Math.min(0.5, Number(deltaPct) / 100));
  const N = Math.max(1e5, Number(streamM) * 1e6);
  const width = Math.ceil(Math.E / eps);
  const depth = Math.ceil(Math.log(1 / delta));
  const counters = width * depth;
  const ramKb = (counters * 4) / 1024; // 32-bit unsigned counters
  const maxErrItems = eps * N;
  return { width, depth, counters, ramKb, maxErrItems };
}
