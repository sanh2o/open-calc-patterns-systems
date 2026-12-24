# Results — Amdahl’s Law: Why 1,000 Cores Stall at 10× Speed

Amdahl’s Law caps speedup at 1 / (1 − p)! With just 10% serial code, 16 cores hit 6.4×, 100 cores hit 9.17×, and INFINITE cores hit a brick wall at exact 10.0×! Even 1% serial caps infinite GPUs at 100×!

- Study ID: Tier 3 #761 (amdahl-law-parallel-cpu-serial-bottleneck)
- Rows written to results/results.csv: 8

## What This Calculation Cannot Say
- Fixed-problem-size workload omitting network latency, cache coherence, and lock-contention slowdown.
