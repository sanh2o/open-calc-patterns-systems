# Results — Cosmic Ray Bit-Flip RAM Clock

Using an illustrative sea-level rate of 0.002 soft flips/GB-month, a 64 GB workstation sees ~1.5 expected flips/year (78% chance of at least one silent flip) — while a 10 TB cluster hits ~20 flips every month!

- Study ID: Tier 3 #482 (cosmic-ray-bit-flip-ram-ecc-clock)
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Baseline rate 0.002 flips/GB-month is an illustrative order-of-magnitude preset; real DRAM varies by node, vendor, and temperature.
- Rowhammer and stuck-bit hardware faults are distinct from single-event cosmic flips.
