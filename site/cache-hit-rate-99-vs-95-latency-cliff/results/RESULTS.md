# Results — Why 99% → 95% Cache Hit Rate Triples Latency

When a cache hit takes 1 ms and a DB miss takes 100 ms, dropping from 99% → 95% quintuples misses (1% → 5%) — tripling average latency from 1.99 ms to 5.95 ms and hitting the database 5× harder!

- Study ID: Tier 3 #587 (cache-hit-rate-99-vs-95-latency-cliff)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes constant miss penalty; real databases degrade nonlinearly under miss-storm queueing.
