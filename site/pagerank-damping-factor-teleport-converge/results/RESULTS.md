# Results — PageRank Convergence: Why d = 0.85 Fixes Dead Ends

Error shrinks by factor d every iteration (spectral gap = 1 − d)! At classic d = 0.85, 20 steps cut residual error to 3.9% (40 steps → 0.15%). At d = 0.99, you need ~300 steps — 15× slower convergence!

- Study ID: Tier 3 #892 (pagerank-damping-factor-teleport-converge)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Toy 5-node static graph without dangling sinks or spam-link farms.
