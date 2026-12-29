# Results — Count-Min Sketch: Tracking Heavy Hitters Among 1 Billion IPs in 200 Kilobytes

Cormode & Muthukrishnan (2005) proved that a w × d counter grid of width w = ⌈e/ε⌉ and depth d = ⌈ln(1/δ)⌉ bounds overcount error within ε·N with probability 1 − δ! For ε = 0.1% and 99.9% confidence, you need just 2,719 × 7 = 19,033 counters = 74.3 KB — independent of how many billion distinct keys exist!

- Study ID: Tier 3 #1195 (count-min-sketch-hash-width-overcount-bound)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Works for non-negative increments (turnstile updates with deletions require Count-Sketch median instead of min).
- Conservative-update variant cuts empirical overcount further on skewed Zipf traffic.
