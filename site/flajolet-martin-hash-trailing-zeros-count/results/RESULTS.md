# Results — Flajolet–Martin Bit Counting: Estimating 1 Billion Unique Visitors From Trailing Zeros

Under Flajolet–Martin (1985) streaming math, seeing a max hash run of R = 30 trailing zeros implies N ≈ 2³⁰ / 0.7735 = 1.39 billion distinct visitors using just 5 bits of RAM! Averaging across M = 256 independent hash groups shrinks standard error to 0.78 / √256 = 4.9%!

- Study ID: Tier 3 #1492 (flajolet-martin-hash-trailing-zeros-count)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Very small cardinalities (<5·M) require linear-counting bias correction.
- HyperLogLog outperforms plain Flajolet–Martin in practical implementations.
