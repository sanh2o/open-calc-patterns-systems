# Results — Galton–Watson Extinction Paradox: Why Even R₀ = 1.5 Viruses Die Out 42% of the Time

Solving the exact Poisson Galton–Watson fixed-point equation q = exp[R₀·(q − 1)] reveals that even at R₀ = 1.5, a single introduction goes extinct 41.7% of the time (probability of a major outbreak = only 58.3%!). Push R₀ = 2.0 and it still dies out 20.3% of the time!

- Study ID: Tier 3 #1491 (galton-watson-branching-extinction-prob)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes Poisson offspring count; overdispersed superspreading (k < 1) increases extinction probability dramatically.
- Infinite population ignores eventual herd-immunity saturation.
