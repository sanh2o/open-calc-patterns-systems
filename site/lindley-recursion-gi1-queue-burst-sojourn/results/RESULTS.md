# Results — Lindley Queue Recursion: Tracing One 3-Job Burst Across 10 Calm Arrivals

After a single +25 ms burst (vs. 10 ms spacing and 8 ms normal work), Lindley's exact recursion ripples delay forward across 8 consecutive future jobs — multiplying a single 15 ms spike into 64 ms of total innocent waiting!

- Study ID: Tier 3 #1697 (lindley-recursion-gi1-queue-burst-sojourn)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Deterministic post-burst jobs illustrate pure recovery mechanics without compound random bursts.
