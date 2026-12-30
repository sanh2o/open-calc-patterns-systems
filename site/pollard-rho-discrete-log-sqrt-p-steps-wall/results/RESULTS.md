# Results — Pollard's Rho ECC Security Wall: Why a 256-Bit Curve Still Gives 128-Bit Strength

Under exact Pollard's rho expected steps √(π·n/2), cracking a 128-bit elliptic curve takes only 2^64.3 operations (breakable by a massive cluster!). Double the curve to 256 bits (Bitcoin/TLS P-256) and attack cost leaps straight to 2^128.3 steps — utterly unbreakable for the age of the solar system!

- Study ID: Tier 3 #1496 (pollard-rho-discrete-log-sqrt-p-steps-wall)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Classical complexity only; ignores quantum Shor's algorithm threat and side-channel implementation leaks.
