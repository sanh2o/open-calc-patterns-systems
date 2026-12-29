# Results — Vitter's Reservoir Sampling: Uniform Random Sampling Over an Infinite Stream in O(k) RAM

Keep the first k items; for every subsequent i-th item, swap it in with exact probability k/i! By telescoping induction, every item ends with exact k/N inclusion odds — while the total number of swaps across 1 BILLION items is only k·ln(N/k) ≈ 1,612 swaps (O(k log N))!

- Study ID: Tier 3 #1194 (reservoir-sampling-stream-uniform-1-over-n)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Unweighted uniform stream sampling; weighted streaming uses Efraimidis–Spirakis priority keys u^(1/w).
- Assumes single-pass sequential access; parallel distributed streams merge via reservoir min-heaps.
