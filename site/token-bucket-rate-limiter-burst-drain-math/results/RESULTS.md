# Results — API Token-Bucket Rate Limiting: Exact Burst Survival Time & 429 Throttle Share

During a spike λ > r, the bucket drains at net rate (λ − r), emptying completely in exact T_drain = B / (λ − r) = 500 / 250 = 2.0 seconds! Once empty, steady throttle rejection locks at (λ − r)/λ = 71.4% — and even a 10-second burst gets 57% of requests rejected!

- Study ID: Tier 3 #1197 (token-bucket-rate-limiter-burst-drain-math)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes full bucket at spike onset; back-to-back waves hit a depleted bucket immediately.
- Distributed multi-node API gateways incur small race slack unless synchronized in Redis/Lua.
