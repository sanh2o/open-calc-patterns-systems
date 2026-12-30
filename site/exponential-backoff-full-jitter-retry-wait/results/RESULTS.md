# Results — Exponential Backoff & Full Jitter: Why Synchronized Retries Stampede Downed Databases

Over 8 retry attempts (base 100 ms, cap 30 s), deterministic backoff slams the server in 8 identical thundering-herd spikes totaling 25.5 s — Full Jitter spreads every retry uniformly across [0, W_k], cutting mean wait 50% and flattening peak spikes!

- Study ID: Tier 3 #1596 (exponential-backoff-full-jitter-retry-wait)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Measures client wait schedule only; real peak QPS depends on outage synchronization and retry budgets.
