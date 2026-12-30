# Results — Phi Accrual Failure Detector: Turning Silent Heartbeat Delays Into Exact Crash Odds

Under Gaussian heartbeat spacing (mean 1,000 ms, σ = 200 ms), a 1.6 s silence reaches φ = 2.87 (0.13% false-alarm odds), while 2.0 s silence shoots past φ = 6.5 (less than 1 in 3 million chance the node is still alive!)

- Study ID: Tier 3 #1595 (phi-accrual-failure-detector-heartbeat-phi)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Real GC pauses produce fat-tailed heartbeat delays where Gaussian φ overestimates crash certainty.
