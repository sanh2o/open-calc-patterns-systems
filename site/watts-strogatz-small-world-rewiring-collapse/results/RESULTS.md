# Results — Watts-Strogatz Small-World Networks: Why Rewiring 1% of Links Collapses Distance 6.6x

In a 1,000-node ring lattice (degree k = 10, average path L₀ = 50 hops), rewiring a tiny 1.0% of edges keeps local friend-group clustering 97.0% intact — yet collapses global shortest-path length 6.6x down to just 7.6 hops, creating the famous Watts-Strogatz small-world sweet spot!

- Study ID: Tier 3 #1292 (watts-strogatz-small-world-rewiring-collapse)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Mean-field scaling assumes large N ≫ k and continuous shortcut density; very small graphs show finite-size variance.
- Real social networks also exhibit heavy-tailed hubs (scale-free degree distributions) beyond uniform degree k.
