export function compute({ threshPct, streamM, uniqueM }) {
  const phi = Math.max(0.00005, Math.min(0.5, Number(threshPct) / 100));
  const N = Math.max(1, Number(streamM)) * 1e6;
  const U = Math.max(1000, Number(uniqueM) * 1e6);
  const counters = Math.max(1, Math.ceil(1 / phi) - 1);
  const maxErrEvents = N / (counters + 1);
  const mgKb = (counters * 16) / 1024; // 8B key + 8B counter
  const exactMb = (U * 24) / (1024 * 1024); // 24B hash-table entry
  const compressionX = (exactMb * 1024) / mgKb;
  return { counters, maxErrEvents, mgKb, exactMb, compressionX };
}
