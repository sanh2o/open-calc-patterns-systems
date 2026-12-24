# Results — Why Zip Crushes Logs 80% Yet Fails on JPEGs

Raw uncompressed files store 8.0 bits per byte. Structured JSON/logs carry only ~1.2–1.8 bits/byte (~80% shrinkage!), English prose carries ~4.5 (~44% shrinkage), while encrypted/JPEG bytes sit at ~7.99 bits/byte!

- Study ID: Tier 3 #649 (gzip-zipf-text-vs-random-bytes-ratio)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Illustrative per-format entropy midpoints; real LZ dictionary compressors exploit multi-byte repeats below 0-order byte entropy.
