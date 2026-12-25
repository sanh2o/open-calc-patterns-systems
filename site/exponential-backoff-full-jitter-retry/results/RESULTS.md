# Results — Exponential Backoff + Full Jitter: Ending Thundering-Herd Storms

Plain exponential backoff aligns clients into lockstep spikes (1s, 2s, 4s, 8s…). AWS's Full Jitter draws uniformly from [0, cap] — cutting average wait time by exact 50% and flattening peak server spikes dramatically!

- Study ID: Tier 3 #995 (exponential-backoff-full-jitter-retry)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Retry budgets (e.g., max 10% retry ratio) are also needed to prevent cascading outages.
- Does not guarantee FIFO fairness across contending clients.
