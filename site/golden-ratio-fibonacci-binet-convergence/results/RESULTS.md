# Results — Fibonacci & Binet's Formula: Exact Integers From Irrational √5

Binet's closed form Fₙ = (φⁿ − ψⁿ) / √5! Because |ψ| = 0.618 < 1, the shadow term ψⁿ/√5 shrinks exponentially to 0.0036 by n=10 — so round(φⁿ/√5) nails EVERY Fibonacci number exactly for n ≥ 0!

- Study ID: Tier 3 #1095 (golden-ratio-fibonacci-binet-convergence)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- IEEE-754 double precision loses exact last digits beyond n ≈ 70.
- Big-integer matrix exponentiation gives exact arbitrary Fₙ in O(log n).
