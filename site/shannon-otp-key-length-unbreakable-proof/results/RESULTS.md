# Results — One-Time Pad: Why Unbreakable Needs Equal Key

Shannon proved (1949) perfect secrecy requires key length ≥ message length (H(K) ≥ H(M)) with ZERO reuse! Sending 1 GB of video takes 1 GB of fresh true-random key — and reusing it once collapses secrecy instantly via XOR cancellation!

- Study ID: Tier 3 #641 (shannon-otp-key-length-unbreakable-proof)
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Information-theoretic key size only; excludes authentication (MAC) which prevents bit-flipping tampering.
