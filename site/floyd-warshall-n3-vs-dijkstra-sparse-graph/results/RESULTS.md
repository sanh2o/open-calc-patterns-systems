# Results — Floyd–Warshall vs. Dijkstra: Exact Sparse-Graph Tipping Point

On a 1,000-node sparse road network (average degree d = 4, E = 4,000 edges), Floyd–Warshall burns 1.0 billion ops — while N× repeated Dijkstra finishes in just 50 million ops (20× faster!)

- Study ID: Tier 3 #1794 (floyd-warshall-n3-vs-dijkstra-sparse-graph)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores SIMD cache-locality advantages of contiguous Floyd–Warshall arrays.
