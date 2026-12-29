# Results — Zero-Knowledge Proof Soundness Rounds: Why Graph 3-Coloring Needs 8,828 Rounds While Schnorr Takes 1

Soundness error decays as εʳ, requiring r = ⌈λ / (−log₂ ε)⌉ rounds: checking one edge of a 100-edge graph (ε = 0.99) demands 8,828 rounds (1.1 MB proof!) for 128-bit security, classic binary Fiat–Shamir (ε = 0.50) takes 128 rounds (16 KB), and a 256-way byte challenge (ε = 1/256) cuts it to just 16 rounds (2 KB)!

- Study ID: Tier 3 #1393 (zkp-fiat-shamir-soundness-rounds-bits)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Fiat–Shamir soundness assumes the challenge hash acts as a random oracle; weak hashes or omitting public inputs from the hash transcript breaks security completely.
- Parallel repetition of certain multi-prover proofs does not always shrink error strictly as εʳ, though standard public-coin sigma protocols do.
