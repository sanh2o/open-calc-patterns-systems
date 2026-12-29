# Results — Microservice Retry-Storm Cascades: How 3 Retries Across 4 Layers Multiply Traffic 256×

Retries compound multiplicatively across service call depth d: a 3-retry policy across 4 stacked services creates a 4⁴ = 256× worst-case call explosion! Even at a modest 40% per-hop timeout rate, expected backend load leaps 7.0× — slamming a healthy 40%-utilized database to 278% overload and locking the outage permanently!

- Study ID: Tier 3 #1397 (retry-storm-metastable-cascade-multiplier)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- In real overloaded queues, failure probability p rises endogenously as ρ_eff climbs — causing an even sharper runaway feedback loop than fixed-p curves show.
- Token-bucket retry budgets and adaptive concurrency limits (AIMD) break the positive-feedback loop when implemented consistently.
