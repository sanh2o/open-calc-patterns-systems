# Results — Hash Table Linear-Probing Load Cliff

Knuth’s exact linear-probing law proves misses cost ½(1 + 1/(1−α)²): at α = 0.50 you check 2.5 slots, at α = 0.75 it jumps to 8.5, at α = 0.90 it hits 50.5, and at α = 0.95 it explodes to 200.5 slots!

- Study ID: Tier 3 #588 (hash-table-load-factor-probe-explosion)
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Assumes ideal uniform hash function; adversarial collisions require keyed hashes like SipHash.
