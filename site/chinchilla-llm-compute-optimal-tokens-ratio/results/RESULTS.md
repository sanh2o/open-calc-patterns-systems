# Results — Chinchilla Scaling: The 20-Tokens-Per-Parameter Rule

DeepMind’s Chinchilla law puts training compute at C = 6·N·D FLOPs and optimal balance at D* ≈ 20 tokens per parameter! So a 70B dense model wants 1.4 TRILLION tokens (~5.88 × 10²³ FLOPs ≈ 17 days on 1,024 H100s at 40% MFU!)

- Study ID: Tier 3 #763 (chinchilla-llm-compute-optimal-tokens-ratio)
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Dense transformer approximation; MoE routing, synthetic repetition, and over-training shift optimal D/N ratios.
