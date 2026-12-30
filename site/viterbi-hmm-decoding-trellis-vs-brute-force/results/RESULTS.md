# Results — Viterbi Algorithm Magic: Why Decoding 30 Speech Frames Drops 10³⁰ Paths to 3,000 Ops

Decoding a 10-state Hidden Markov sequence over just T = 30 steps requires 10³⁰ brute-force paths (longer than the age of the universe!) — while Andrew Viterbi's dynamic-programming trellis nails the EXACT global optimum in just 30 × 10² = 3,000 ops (under 1 millisecond)!

- Study ID: Tier 3 #1494 (viterbi-hmm-decoding-trellis-vs-brute-force)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Omits constant-factor log-probability additions and memory backpointer storage O(T·S).
