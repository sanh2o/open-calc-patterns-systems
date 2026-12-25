# Results — RSA Key Size Cliff: Why 2048-Bit RSA ≈ 112-Bit AES

AES brute-force grows as 2ᵇ (linear in bits!), while RSA factoring yields to the sub-exponential General Number Field Sieve (GNFS)! Going 1,024 → 2,048 bits jumps security only from ~80 bits → ~112 bits — requiring 15,360-bit RSA to match 256-bit AES!

- Study ID: Tier 3 #896 (rsa-key-bits-vs-gnfs-factoring-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Asymptotic GNFS neglects constant-factor overheads, memory bandwidth, and future quantum Shor's algorithm threats.
