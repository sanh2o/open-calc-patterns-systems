# Results — A* vs. Dijkstra: Why a Simple Compass Cuts Search 4×

On a clear 15×15 grid from corner to opposite corner, Dijkstra expands practically ALL 225 nodes blindly! Exact admissible A* (w = 1.0) steers straight along the corridor — finding the exact optimal path dramatically faster!

- Study ID: Tier 3 #897 (dijkstra-vs-astar-heuristic-nodes-explored)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Small 15×15 uniform-cost grid; real road networks use contraction hierarchies and live traffic weights.
