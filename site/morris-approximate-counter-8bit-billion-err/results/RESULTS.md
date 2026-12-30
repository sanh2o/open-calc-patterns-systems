# Results — Morris Approximate Counter: Counting to 100 Million Inside a Single 8-Bit Byte

Robert Morris's 1978 trick stores log₂(N) in one byte: with base a = 1.08, 8 bits (c = 255) stretches all the way past 4.2 billion events! At classic base 2 (a = 2), just c = 27 reaches 134 million — with ±71% standard error unless averaged!

- Study ID: Tier 3 #1593 (morris-approximate-counter-8bit-billion-err)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Single counter only; Morris+ averages m independent copies to shrink std error by 1/√m.
