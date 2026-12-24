# Results — Bloom Filter Magic: 1.2 Bytes per Billion Items

An optimal Bloom filter needs only 9.59 bits (1.20 bytes) per element for a 1% false-positive rate — packing 1 billion keys into ~1.20 GB, regardless of how huge each URL or UUID is!

- Study ID: Tier 3 #487 (bloom-filter-false-positive-memory-magic)
- Rows written to results/results.csv: 4

## What This Calculation Cannot Say
- Assumes independent uniform hash functions; standard Bloom filters do not support element deletion.
