# Results — Reservoir Sampling (Algorithm L): Skipping 99.9% of a Billion-Row Stream Uniformly

Drawing k = 1,000 uniform samples from N = 100 million events inspects every item naively (10⁸ RNG calls!) — Vitter's Algorithm L achieves the EXACT same uniformity in just ~12,513 RNG jumps, a 7,992× speedup!

- Study ID: Tier 3 #1592 (reservoir-sampling-vitter-stream-uniform-k)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes fast seek/skip or cheap counter decrement on sequential streams.
- Weighted streams require Efraimidis–Spirakis exponential keys instead.
