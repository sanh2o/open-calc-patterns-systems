export function compute({ epsPct = 0.1, confPct = 99 } = {}) {
  const eps = Math.max(0.00005, (Number(epsPct) || 0.1) / 100);
  const delta = Math.max(0.0001, Math.min(0.2, 1 - (Number(confPct) || 99) / 100));
  const width = Math.ceil(Math.E / eps);
  const depth = Math.ceil(Math.log(1 / delta));
  const counters = width * depth;
  const memKb = (counters * 4) / 1024; // 32-bit unsigned counters
  return { width, depth, counters, memKb };
}
