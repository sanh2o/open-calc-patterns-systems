# Results — Fermi’s Piano Tuners: Why Factor Errors Cancel

Multiplying 5 independent guesses that are each off by ±2× does NOT explode to 32× — in log space the root-sum-square spread is just 2^(√5) ≈ 4.7× (and median cancels bias right toward the true answer, ~108 tuners)!

- Study ID: Tier 3 #599 (fermi-piano-tuners-chicago-error-cancel)
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Works only when guesses are unbiased and errors are roughly independent (correlated optimism breaks cancellation).
