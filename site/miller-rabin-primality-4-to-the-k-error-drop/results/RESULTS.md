# Results — Miller–Rabin Primality Testing: Why 40 Coin-Flip Rounds Beat Cosmic-Ray Hardware Odds

Michael Rabin (1980) proved that for ANY odd composite number (even nasty Carmichael numbers!), at least 75% of bases expose it in a single test — bounding false-prime odds by (1/4)^k! Just k = 40 rounds shrinks error below 8.3 × 10⁻²⁵ (a billion times less likely than a hardware bit-flip)!

- Study ID: Tier 3 #1199 (miller-rabin-primality-4-to-the-k-error-drop)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Covers worst-case odd composites (like adversarial RSA primes); random composites fail even faster.
- Deterministic AKS runs in polynomial time yet is ~100,000× slower than 40-round Miller–Rabin.
