# Results — CRC Checksum Escape Odds: Exact 1-in-4.3-Billion Math Behind CRC-32 Frame Guards

CRC-8 misses 1 in 256 bad packets (0.39%), CRC-16 misses 1 in 65,536 — while CRC-32 misses just 1 in 4,294,967,296 (0.000000023%), explaining why 100 Gbps Ethernet trusts it blindly!

- Study ID: Tier 3 #1597 (crc32-polynomial-burst-error-detection-prob)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Random accidental errors only — zero adversarial cryptographic tamper resistance.
- Assumes generator polynomial has both x⁰ and x^r terms (true for all standard CRCs).
