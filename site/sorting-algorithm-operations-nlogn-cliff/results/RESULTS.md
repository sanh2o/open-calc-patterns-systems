# Results — Sorting Algorithm Cliff: O(n²) vs O(n log n)

Sorting 1 million records takes ~500 billion comparisons with selection/bubble sort (~8.3 minutes at 10⁹ ops/s) vs ~19.9 million with merge sort (~20 milliseconds) — a ~25,085× algorithmic speedup!

- Study ID: Tier 3 #486 (sorting-algorithm-operations-nlogn-cliff)
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Counts comparisons only; excludes cache misses, memory allocation, and radix/counting linear-time sorts.
