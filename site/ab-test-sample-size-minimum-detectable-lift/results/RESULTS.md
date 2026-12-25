# Results — A/B Test Sample Size: Why Small Lifts Need Millions

Required sample size per variant explodes as 1 / δ²! Using Evan Miller’s exact rule n ≈ 16 · p(1−p) / δ² (80% power, α = 5%): detecting 4% → 5% needs 15,360/arm, while 4.0% → 4.2% explodes 25× to ~153,600/arm (307k total!)

- Study ID: Tier 3 #894 (ab-test-sample-size-minimum-detectable-lift)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Fixed-horizon non-sequential test; peeking requires alpha-spending or sequential probability ratio bounds.
- Assumes independent visitors (network/social spillover violates independence).
