# Results — Shortest-Job-First vs. FIFO Head-of-Line Blocking: Why 5% Slow Queries Multiply Everyone's Wait 5×

Under the exact M/G/1 Pollaczek–Khinchine theorem, FIFO forces tiny 10 ms requests to wait 728 ms behind elephant queries! Switching to non-preemptive Shortest-Job-First (SJF) slashes fast-job wait 3.9× down to 186 ms (and overall mean wait by 61%) without buying a single extra CPU core!

- Study ID: Tier 3 #1398 (sjf-vs-fifo-head-of-line-pollaczek-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Strict SJF requires knowing or estimating job size upfront; when sizes are unknown, Multi-Level Feedback Queues (MLFQ / LAS) approximate SJF dynamically.
- Without aging or reserved capacity, strict priority can starve slow jobs near ρ → 100%.
