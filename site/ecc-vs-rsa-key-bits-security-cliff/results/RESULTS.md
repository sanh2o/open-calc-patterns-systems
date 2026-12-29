# Results — Elliptic Curves vs. RSA: Why 256-Bit Security Needs 512-Bit ECC or 15,360-Bit RSA

Pollard's rho attacks ECC in exponential O(2^(b/2)) time (2:1 key-to-security), whereas the General Number Field Sieve cracks RSA in sub-exponential L[1/3] time! Matching 128-bit security takes 256-bit ECC vs. ~3,000-bit RSA (11.5x bigger); push to 256-bit security and RSA balloons past 14,500 bits — a 28x size explosion!

- Study ID: Tier 3 #1293 (ecc-vs-rsa-key-bits-security-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Both RSA and ECC fall to Shor's algorithm on a cryptographically relevant fault-tolerant quantum computer.
- Real TLS certificates include full signature chains, making total wire-size savings even larger than raw public-key difference.
