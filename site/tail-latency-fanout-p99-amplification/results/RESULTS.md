# Results — The Tail at Scale: Why 99%-Fast Microservices Make 63% of User Pages Slow

Because a fan-out request must wait for its SLOWEST straggler, user slow-page probability explodes as 1 − (1 − q)^N: at 1% single-server tail risk and N = 100 shards, 63.4% of EVERY user request hits the tail! Sending a hedged backup copy slashes independent tail risk from q to q², dropping N = 100 slow pages from 63.4% straight down to 1.0%!

- Study ID: Tier 3 #1297 (tail-latency-fanout-p99-amplification)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes independent server stragglers; correlated overload (shared database lock or power/network storm) defeats naive hedging.
- Blindly hedging every request on an already-saturated cluster can trigger a retry-storm meltdown without token-bucket budgets.
