# Results — B+ Tree Database Depth: Why 100 Million Rows Fit in Just 4 Disk Reads

Packing 200 keys per 4 KB page turns a 100-million-row index into a pancake just 4 levels tall (200⁴ = 1.6 billion keys!) — beating a binary tree's 27 random disk seeks by 6.8×!

- Study ID: Tier 3 #1598 (b-tree-vs-bplus-tree-fanout-disk-io-depth)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes 100% packed pages; real B+ trees average ~69% fill factor (lowering effective M slightly).
