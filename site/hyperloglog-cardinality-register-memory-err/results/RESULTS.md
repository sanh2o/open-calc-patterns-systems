# Results — HyperLogLog: Counting 1 Billion Unique Users in Just 12 Kilobytes

HyperLogLog splits hashes across m = 2ᵖ tiny 6-bit registers! Relative standard error is exact 1.04 / √m — with p = 14 (16,384 registers = 12 KB!), error stays near ±0.81%, crushing exact sets by ~2.5 MILLION× memory!

- Study ID: Tier 3 #1096 (hyperloglog-cardinality-register-memory-err)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- HLL cannot return individual IDs or exact membership checks (use Bloom filters for that).
- Very small cardinalities switch to Linear Counting bias correction.
