# Results — Chernoff vs. Hoeffding Sample Bounds: Cutting Rare-Event Audits by 10× (#1500)

To pin a rare 2% error rate within ±1 percentage point at 95% confidence (δ = 0.05), variance-blind Hoeffding N = ln(2/δ)/(2ε²) demands a massive 18,445 trials — whereas multiplicative Chernoff N = 3·ln(2/δ)/(μ·rel²) exploits the tiny mean to slash sample size by 8.3× to 2,214 trials!

- Study ID: Tier 3 #1500 (chernoff-hoeffding-tail-bound-sample-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Multiplicative form with constant 3 assumes relative tolerance ε/p ≤ 1; exact KL-divergence Chernoff bounds tighten constants slightly further.
- Both are non-asymptotic worst-case guarantees — normal CLT confidence intervals run ~2× smaller still.
