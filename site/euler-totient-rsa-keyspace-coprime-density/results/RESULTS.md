# Results — Euler's Totient & Coprime Odds: Why Two Random Integers Are Coprime Exact 6/π² of the Time

Two integers avoid sharing prime p with probability (1 − 1/p²)! Multiplying across ALL primes gives Π (1 − 1/p²) = 1 / ζ(2) = 6 / π² = 60.7927% — AND Euler's totient density φ(n)/n averages out to the exact same 6/π² constant that underpins RSA cryptography!

- Study ID: Tier 3 #1200 (euler-totient-rsa-keyspace-coprime-density)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Interactive N capped at 5,000 for instant browser summation; true 6/π² limit holds asymptotically as N → ∞.
- Cryptographic RSA uses 1024-bit primes where factoring n to find φ(n) is computationally infeasible.
