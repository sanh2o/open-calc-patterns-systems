# Results — Lattice Percolation Phase Transition: Why Adding Just 2% More Trees Turns a Spark Into a Megafire

Site percolation obeys a universal power law P_∞ ~ ((p − p_c)/(1 − p_c))^β with 2D critical exponent β = 5/36 ≈ 0.139: on a 2D square lattice (p_c = 59.27%), crossing from 59% to 62% occupancy snaps spanning probability from 0.0% straight to 69.4% — an explosive phase-transition cliff!

- Study ID: Tier 3 #1400 (lattice-percolation-threshold-connectivity-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- The pure power law ((p−p_c)/(1−p_c))^β is asymptotically exact near p_c⁺ and matches endpoints (0 at p_c, 1 at 1); exact finite-lattice Monte Carlo curves exhibit slight non-universal curvature in the mid-range.
- Finite grids of width L smooth the sharp step over a rounding window Δp ~ L^{−1/ν}.
