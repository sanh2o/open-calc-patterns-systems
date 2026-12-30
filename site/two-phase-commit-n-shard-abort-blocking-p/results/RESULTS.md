# Results — Two-Phase Commit (2PC) Fragility: Why 100 Microservices Abort 63% of Transactions

At 1% per-shard failure probability (p = 0.01), a 5-shard 2PC transaction succeeds 95.1% of the time — yet scaling to 100 shards collapses commit success all the way down to 36.6% (63.4% aborted!)

- Study ID: Tier 3 #1600 (two-phase-commit-n-shard-abort-blocking-p)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes independent per-shard failures; correlated network partitions abort even more aggressively.
- Excludes coordinator crash blocking latency.
