# Results — Kalman Filter Gain: Why Fusing Two Noisy Sensors Beats Both

Exact 1D Kalman update weights by inverse variance! Two equal σ=4 m sensors get gain K = 0.50 — slashing combined uncertainty to σ_post = 4 / √2 = 2.83 m! Precision adds cleanly: 1/σ_new² = 1/σ₁² + 1/σ₂²!

- Study ID: Tier 3 #1098 (kalman-gain-sensor-fusion-variance-shrink)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Correlated sensor biases (systematic GPS multipath) defeat independent Gaussian error shrinkage.
- Nonlinear motion models require EKF or UKF linearization.
