# Results — Cuckoo Hashing: Two Hash Choices Unlock O(1) Worst-Case Lookups

Classic 2-choice cuckoo hashing delivers exact O(1) worst-case lookups (just 2 array reads!), hitting a hard phase cliff at 50% load. Add a 3rd hash choice and capacity leaps straight to 91.8% — 97.7% at k = 4!

- Study ID: Tier 3 #994 (cuckoo-hashing-two-tables-load-threshold)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Inserts near the phase threshold trigger long eviction chains and occasional rehashes.
- Linear probing often beats cuckoo on CPU cache misses at low loads (α < 0.5).
