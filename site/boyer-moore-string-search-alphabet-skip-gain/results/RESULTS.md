# Results — Boyer–Moore Sublinear Search: Reading Only 5% of a File to Find a 20-Char Word

Under Boyer–Moore's classic average-case skip E[skip] ≈ M / (1 + M/Σ), searching a 20-char word in English ASCII text (Σ = 95) leaps ~16.5 characters per mismatch — inspecting just 6.1% of the file! On 4-letter DNA (Σ = 4), skips choke down to 3.3 characters!

- Study ID: Tier 3 #1499 (boyer-moore-string-search-alphabet-skip-gain)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes uniform i.i.d. characters; skewed real English prose (lots of 'e', spaces) gives slightly shorter skips than uniform Σ = 95.
