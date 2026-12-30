# Results — Cuckoo vs. Bloom Filter: Fewer Bits per Key + Free Deletion!

Targeting ε = 0.1% false positives, a classic Bloom filter uses 14.38 bits/key — yet a Cuckoo filter (supporting delete!) uses just 13.65 bits/key, beating Bloom past ε < 0.3%!

- Study ID: Tier 3 #1795 (cuckoo-filter-vs-bloom-fingerprint-bits-fpr)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Cuckoo insertion can fail if bucket capacity hits 100% overload without resizing.
