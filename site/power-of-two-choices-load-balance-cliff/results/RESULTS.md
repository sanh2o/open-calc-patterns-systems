# Results — The Power of Two Random Choices: How Peeking at Just One Extra Server Cuts Overload 7x

In heavily loaded balls-into-bins (avg 50 jobs/server across 10,000 servers), pure random routing (d = 1) spikes the hottest server by +30.3 jobs (+60.7% overload!). Inspecting just d = 2 random servers collapses peak overload to +4.2 jobs (+8.4%) — a 7.2x reduction independent of traffic load — while d = 3 only trims it to +3.0!

- Study ID: Tier 3 #1299 (power-of-two-choices-load-balance-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Stale load measurements (herd behavior when multiple load balancers read delayed server metrics simultaneously) can erode P2C gains unless jittered.
- Assumes roughly homogeneous job sizes; heavy-tailed elephant queries still require per-server concurrency caps.
