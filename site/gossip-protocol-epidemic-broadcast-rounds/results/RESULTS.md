# Results — Epidemic Gossip Protocols: How 1,000,000 Servers Sync in 15 Rounds Without a Leader

Under Pittel's exact epidemic push-gossip law R = log_{1+f}(N) + ln(N)/f, scaling a cluster 1,000x (from 1,000 to 1,000,000 nodes at fanout f = 3) only nudges convergence from 7.3 rounds to 14.6 rounds (1.46 seconds at 100 ms ticks!) while each node sends just 44 tiny messages instead of 999,999!

- Study ID: Tier 3 #1295 (gossip-protocol-epidemic-broadcast-rounds)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes uniform random peer selection across a connected overlay; network partitions or stale membership views delay tail nodes.
- Real SWIM/Serf deployments add piggybacked piggyback failure-detection pings inside each gossip packet.
