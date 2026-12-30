# Results — Quorum Order-Statistic Latency: Why Raft Waits for the Median, Not the Slowest Node

For 5 i.i.d. Exp(mean 10 ms) replicas, waiting for ALL 5 takes 22.8 ms (H₅ = 2.28×) — whereas a Raft quorum of 3 finishes in just 7.8 ms (nearly 3× faster!), erasing tail-latency spikes automatically!

- Study ID: Tier 3 #1691 (raft-log-replication-quorum-latency-tail-p99)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes independent identical exponential node delays without correlated network switches.
