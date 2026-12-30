# Results — Radix Sort vs. Quicksort: Exact Point Where O(d·N) Beats N·log₂(N)

Sorting 1 million 32-bit integers in 4 byte-wide passes takes ~4× work units vs. ~20 comparisons per key for mergesort — a theoretical 5.0× pass advantage (and 1.8× faster wall-clock after memory overhead)!

- Study ID: Tier 3 #1694 (radix-sort-vs-comparison-nlogn-key-width-cut)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores histogram array overhead (2^b buckets) and CPU cache misses.
