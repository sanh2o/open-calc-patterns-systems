# Results — Kalman Sensor Fusion: Better Than Either Sensor Alone

Inverse-variance fusion weights each sensor by 1 / σ² (Kalman gain K = σ₁² / (σ₁² + σ₂²))! Two equal ±10 m sensors shrink error to ±7.07 m (√2 better!); fusing ±2 m + ±20 m gives ±1.99 m — strictly beating the best sensor!

- Study ID: Tier 3 #893 (kalman-filter-two-noisy-sensors-variance)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes independent zero-bias Gaussian errors; correlated GPS multipath or outlier glitches break pure quadratic fusion.
