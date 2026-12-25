# Results — Consistent Hashing: Why 150 Virtual Nodes Tame Hot Shards

Adding just 1 server to a naive modulo hash reshuffles ~89% of keys. Consistent hashing moves only 1/K — and placing V = 150 virtual nodes per server cuts load standard deviation from ~90% down to ~8%!

- Study ID: Tier 3 #992 (consistent-hashing-virtual-nodes-balance)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Hot keys (e.g., viral celebrity posts) still overload a single shard regardless of ring balance.
- Assumes uniform key-hash distribution.
