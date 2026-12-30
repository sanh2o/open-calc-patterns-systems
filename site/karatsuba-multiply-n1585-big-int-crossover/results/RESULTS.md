# Results — Karatsuba Multiplication: Beating Grade-School O(n²) Math With 3 Multiplies Instead of 4

When Anatoly Karatsuba replaced 4 half-size multiplies with 3 plus a few additions, runtime fell from O(n²) straight to O(n^1.585)! On 1,024-limb big-integers, Karatsuba runs 17.6× fewer multiplies than grade-school — hitting 40× faster at 4,096 limbs!

- Study ID: Tier 3 #1495 (karatsuba-multiply-n1585-big-int-crossover)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Simplified single constant c; real CPU crossover points (~16–40 limbs) depend heavily on L1 cache, SIMD, and carry latency.
