# Results — Traveling Salesman Complexity Cliff: Brute-Force (n−1)!/2 vs. Held–Karp DP (n²·2ⁿ) RAM Wall

For n = 22 cities on a 10 Gops/s machine, brute-force checks 2.55×10¹⁹ tours (81 million years!), while Held–Karp DP solves the exact optimum in 2.0×10⁹ ops (0.20 sec, 738 MB RAM) — yet push to n = 32 cities and Held–Karp's DP table explodes past 1.1 TERABYTES of RAM!

- Study ID: Tier 3 #1399 (tsp-held-karp-dp-vs-brute-force-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Held–Karp only needs the previous subset-size layer in memory at any step, trimming peak RAM to ~C(n, n/2)·n·8 bytes (roughly √(2/πn) smaller — still ~200 GB at n=32).
- Euclidean 2D TSP admits branch-and-cut exact solutions for tens of thousands of cities despite worst-case NP-hardness.
