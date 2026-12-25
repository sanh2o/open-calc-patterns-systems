# Results — Kaplan–Meier Survival Curves: Handling Patients Who Leave Early

Kaplan–Meier updates survival probability only at observed event times by multiplying (1 − dᵢ/nᵢ), removing censored dropouts cleanly from the at-risk denominator nᵢ — keeping every observed month strictly unbiased!

- Study ID: Tier 3 #998 (kaplan-meier-censored-survival-estimator)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Fails if censoring is informative (e.g., sicker patients drop out faster).
- Tail estimates with only 1–2 patients left at risk carry huge uncertainty.
