# Results — Gray Code: Why Robots Never Count in Binary

Stepping 7 → 8 in standard binary flips ALL 4 bits simultaneously — a 1 µs glitch can read garbage! Frank Gray’s reflected code (G = n ^ (n >> 1)) flips EXACTLY 1 bit at every single step forever!

- Study ID: Tier 3 #650 (gray-code-rotary-encoder-glitch-free-step)
- Rows written to results/results.csv: 8

## What This Calculation Cannot Say
- Protects single-step transitions only; skipping 2+ slots in one sample bypasses single-bit adjacency.
