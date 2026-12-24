# Results — Hamming Codes: Pinpoint Any Flipped Bit

Classic Hamming (2ʳ−1, 2ʳ−1−r) spends only r parity bits to pinpoint one error in 2ʳ−1 slots: Hamming(7,4) costs 42.9% overhead — scale up to Hamming(255,247) and single-bit self-healing costs just 3.1%!

- Study ID: Tier 3 #642 (hamming-7-4-single-bit-error-correction)
- Rows written to results/results.csv: 8

## What This Calculation Cannot Say
- Corrects exactly 1 flipped bit per block; 2+ simultaneous flips require SECDED, BCH, or Reed–Solomon.
