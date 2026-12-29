# Results — Misra–Gries Streaming Heavy Hitters: Finding Every Top Talker in 10 Billion Packets With 16 KB of RAM

An exact hash table for 50 million unique IPs burns 1.2 GB of SRAM — yet the deterministic Misra–Gries algorithm guarantees ZERO false negatives for any item above threshold φ using just k = ⌈1/φ⌉ − 1 counters: only 999 counters (15.6 KB, a 75,000× memory compression) for φ = 0.1%!

- Study ID: Tier 3 #1391 (misra-gries-heavy-hitter-stream-counters)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Misra–Gries guarantees zero false negatives, but infrequent items arriving near the very end of the stream can remain in the table as false positives unless filtered by a second pass.
- Distributed merges require summing tables and re-pruning (Agarwal et al. mergeable summaries).
