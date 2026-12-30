# Results — Randomized Treap Depth: How Random Priorities Beat Sorted Worst-Case Linked Lists

For 1,000,000 sorted keys, a plain BST crashes into a 1,000,000-step linked list — while a randomized treap averages just 26.8 comparisons (2·(ln N + γ) − 2), a 37,300× speedup with zero rebalancing code!

- Study ID: Tier 3 #1594 (treap-randomized-bst-expected-depth-logn)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Expected average depth; maximum height across all leaves sits closer to ~4.31·ln(N).
