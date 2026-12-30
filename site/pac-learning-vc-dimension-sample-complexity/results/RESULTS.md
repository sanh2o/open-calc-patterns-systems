# Results — PAC Learning & VC Bound: Exact Training Data Needed to Generalize (#1800)

Under the fundamental PAC / VC-dimension bound (m = [d + ln(1/δ)] / ε), learning d = 10 features at ε = 5% error and δ = 5% risk needs 260 samples — demand ε = 1% error and data jumps 5× to 1,300!

- Study ID: Tier 3 #1800 (pac-learning-vc-dimension-sample-complexity)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Omits constant factors and logarithmic log(1/ε) refinements; deep nets generalize tighter via implicit bias.
