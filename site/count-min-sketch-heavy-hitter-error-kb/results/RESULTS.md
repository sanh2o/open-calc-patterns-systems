# Results — Count–Min Sketch Memory: Counting Billions of Stream Events in Kilobytes With Bounded Error

For ε = 0.001 error and 99% confidence (δ = 0.01), a 32-bit Count–Min Sketch needs w = 2,719 × d = 5 = 13,595 counters — just 53.1 KiB (54.4 kB decimal) of RAM whether 1 million OR 10 TRILLION packets fly past!

- Study ID: Tier 3 #1591 (count-min-sketch-heavy-hitter-error-kb)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes non-negative stream updates (deletions require median instead of minimum).
- High-volume heavy hitters dominate; rare tail items drown inside ε·N noise.
