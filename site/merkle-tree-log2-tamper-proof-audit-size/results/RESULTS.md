# Results — Merkle Proof: Audit 1 Billion Rows in 960 Bytes

Binary hash trees compress inclusion proofs to exact ⌈log₂(N)⌉ sibling SHA-256 hashes (32 B each): verifying 1 million records takes just 640 bytes — and 1 BILLION records takes only 960 bytes!

- Study ID: Tier 3 #645 (merkle-tree-log2-tamper-proof-audit-size)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes balanced binary tree with 32-byte digest (SHA-256 / BLAKE3); excludes transport headers.
