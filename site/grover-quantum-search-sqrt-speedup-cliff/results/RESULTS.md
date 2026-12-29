# Results — Grover's Quantum Search Limit: Why Quantum Computers Halve AES-256 Yet Still Need 10^21 Years

Grover's algorithm cuts brute-force search from 2^b down to (π/4)·2^(b/2) — halving effective key bits! That kills 56-bit DES in 0.2 seconds and pressures AES-128 to ~458 years on 1 GHz hardware, yet AES-256 STILL demands 10^21.9 years — 50 billion times the age of the universe — and parallelizing P chips only speeds Grover up by √P!

- Study ID: Tier 3 #1294 (grover-quantum-search-sqrt-speedup-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- A 1 GHz logical fault-tolerant AES-oracle clock is wildly optimistic; surface-code error correction currently runs orders of magnitude slower (~kHz–MHz).
- Assumes ideal zero-decoherence circuits sustained continuously across billions of sequential gate layers.
