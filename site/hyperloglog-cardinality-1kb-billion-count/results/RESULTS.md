# Results — HyperLogLog: Count 1 Billion Users in 12 KB

HyperLogLog tracks only the longest run of leading zeros seen per hash bucket (m = 2ᵖ registers, ~6 bits each): at p = 14 (12.3 KB!), exact standard error is 1.04/√16,384 = 0.81% — over 1,000,000× smaller than storing IDs!

- Study ID: Tier 3 #644 (hyperloglog-cardinality-1kb-billion-count)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Asymptotic standard error for uniform hash functions; small sets use linear counting bias correction.
