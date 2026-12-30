# Results — Pollaczek–Khinchine M/G/1 Law: Why Unpredictable Tasks Multiply Queue Wait 5×

Under exact Pollaczek–Khinchine at 80% load (mean 10 s), clockwork robots (C_v = 0) wait 20 s, exponential jobs (C_v = 1) wait 40 s — and heavy-tailed bursts (C_v = 3) explode wait straight to 200 s (10× worse!)

- Study ID: Tier 3 #1692 (pollaczek-khinchine-mg1-variance-wait-blowup)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Poisson arrivals only; single FIFO server without priority preemption.
