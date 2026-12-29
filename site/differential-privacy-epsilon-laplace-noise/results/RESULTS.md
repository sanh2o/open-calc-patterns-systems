# Results — Differential Privacy (ε): How Much Noise It Takes to Hide One Person in a Census Table

Under Dwork's Laplace Mechanism for counting queries (Δf = 1), noise scale b = 1/ε depends ONLY on privacy budget ε — NEVER on population size! At ε = 0.1 (max attacker odds shift e^0.1 = 1.11x), 95% noise is ±30 people: a razor-sharp 0.03% error on a 100,000-person city, yet a blinding 120% error on a 25-person village!

- Study ID: Tier 3 #1298 (differential-privacy-epsilon-laplace-noise)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Advanced composition / Rényi DP improves multi-query scaling from k down toward √k at the cost of a small failure probability δ > 0.
- Sum or average queries over unbounded incomes require clamping each user's value, introducing bias-variance trade-offs beyond unit counting.
