# Results — Stirling's Formula: Why √(2πn)·(n/e)ⁿ Nails n! to 0.08% by n = 100

James Stirling (1730) proved n! / [√(2πn)·(n/e)ⁿ] = exp(1/(12n) − 1/(360n³) + …)! Even at n = 10 (3,628,800), bare Stirling misses by just −0.83%, and Gosper's / 1+1/(12n) correction shrinks error to −0.003% at n = 10 and −0.00003% at n = 100!

- Study ID: Tier 3 #1193 (stirling-factorial-approximation-error-law)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Asymptotic series diverges if summed to infinite terms for fixed n; truncate after 1–3 terms for optimal accuracy.
- Computed in log-space to avoid IEEE-754 floating-point overflow past 170!.
