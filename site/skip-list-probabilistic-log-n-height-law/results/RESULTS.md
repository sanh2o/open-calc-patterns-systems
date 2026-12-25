# Results — Skip Lists: Replacing Complex Tree Rotations With Coin Flips

Across 1 million keys with coin probability p = 1/2, the expected tallest express lane is only ~20.3 levels high — and average pointer count per node is exact 1 / (1 − p) = 2.0!

- Study ID: Tier 3 #993 (skip-list-probabilistic-log-n-height-law)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Cache locality favors B-trees over linked-list pointer chasing on modern CPUs.
- Worst-case unluckiness can theoretically hit O(n), though probability at n=1M is astronomically tiny.
