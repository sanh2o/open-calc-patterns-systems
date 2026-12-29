export function compute({ log10Nodes, hopRttMs }) {
  const exp = Math.max(1, Math.min(10, Number(log10Nodes)));
  const rtt = Math.max(1, Number(hopRttMs));
  const N = Math.pow(10, exp);
  const log2N = Math.log2(N);
  const avgHops = 0.5 * log2N; // Chord expected lookup path length = 1/2 log2(N)
  const fingerEntries = Math.ceil(log2N);
  const lookupMs = avgHops * rtt;
  const naiveRingHops = N / 2;
  const tableSavingsX = (N - 1) / fingerEntries;
  return { N, avgHops, fingerEntries, lookupMs, naiveRingHops, tableSavingsX };
}
