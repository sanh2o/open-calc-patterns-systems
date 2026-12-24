# Results — Why Universal Lossless Zip Is Impossible

Counting kills universal compression in one line: out of 2ᴺ files of length N bits, fewer than 2^(−k) can EVER shrink by k bits! Trying to shrink by 10 bits works on < 0.1% of all possible bitstrings!

- Study ID: Tier 3 #646 (pigeonhole-lossless-compression-impossible)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Applies to uniform random files; structured real-world data (text, images, SQL) compresses wonderfully.
