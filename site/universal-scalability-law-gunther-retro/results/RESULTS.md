# Results — Universal Scalability Law: Why Adding More Servers Actually Slows You Down

Gunther's Universal Scalability Law adds one quadratic term β·N·(N−1) for cross-talk coherency! With contention α = 0.05 and coherency β = 0.001, throughput peaks at N* = 30 nodes (10.3×) — adding 60 nodes actually crashes it back down!

- Study ID: Tier 3 #996 (universal-scalability-law-gunther-retro)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Parameters α and β must be fitted empirically from load-test benchmarks.
- Does not model NUMA memory-tier jumps or garbage-collection pauses.
