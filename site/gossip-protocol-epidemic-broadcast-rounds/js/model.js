export function compute({ nodesN, fanout, roundMs }) {
  const N = Math.max(10, Number(nodesN));
  const f = Math.max(1, Math.min(10, Math.round(Number(fanout))));
  const ms = Math.max(10, Number(roundMs));
  // Pittel (1987) exact asymptotic push-gossip rounds: log_{1+f}(N) + ln(N)/f
  const pushRounds = Math.log(N) / Math.log(1 + f) + Math.log(N) / f;
  // Karp et al. (2000) push-pull compresses tail to O(log log N)
  const pushPullRounds = Math.log(N) / Math.log(1 + f) + Math.log(Math.max(2, Math.log(N))) / Math.LN2;
  const syncTimeSec = (pushRounds * ms) / 1000;
  const msgsPerNode = f * pushRounds;
  const savedVsBroadcast = (N - 1) / Math.max(1, msgsPerNode);
  return { pushRounds, pushPullRounds, syncTimeSec, msgsPerNode, savedVsBroadcast };
}
