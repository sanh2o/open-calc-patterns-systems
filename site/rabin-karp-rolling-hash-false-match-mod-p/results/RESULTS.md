# Results — Rabin–Karp Rolling Hash: Picking a Prime Modulus So Spurious Collisions Vanish

Scanning N = 10 million characters with a tiny 16-bit prime (q = 65,521) triggers ~153 spurious collisions! Switch to a 31-bit prime (q = 2,147,483,647) and expected false hits crash straight to 0.0047!

- Study ID: Tier 3 #1693 (rabin-karp-rolling-hash-false-match-mod-p)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes independent uniform hash residues; single deterministic prime vulnerable to adversarial collisions.
