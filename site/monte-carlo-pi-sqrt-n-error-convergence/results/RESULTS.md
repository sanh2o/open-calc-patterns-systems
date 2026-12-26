# Results — Monte Carlo π: Why 1 Extra Decimal Digit Costs 100× More Darts

Exact binomial standard error: σ(π̂) = √(π(4−π)/N) ≈ 1.642 / √N! To cut error by 10× (one decimal digit), you must throw 100× more darts — 2.7 MILLION darts just to reach ±0.001!

- Study ID: Tier 3 #1093 (monte-carlo-pi-sqrt-n-error-convergence)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Simple LCG PRNGs have lattice flaws at billions of samples (use PCG/Xoshiro for production).
- Antithetic/quasi-random Sobol sequences beat 1/√N.
