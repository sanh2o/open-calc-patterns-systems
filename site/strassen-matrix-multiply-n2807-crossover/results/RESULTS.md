# Results — Strassen's Matrix Multiplication Crossover: Why O(n²·⁸⁰⁷) Loses on Small Matrices Yet Wins Huge at 4096×4096

Strassen trades 1 sub-multiplication for 18 matrix additions per level: recursing all the way to 1×1 is actually SLOWER than schoolbook O(n³) up to n = 512! Switching to schoolbook at leaf n₀ = 32 beats naive matmul immediately at n = 64 and slices 68% off total FLOPs (3.09× speedup) at n = 16,384!

- Study ID: Tier 3 #1396 (strassen-matrix-multiply-n2807-crossover)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- On modern GPUs with Tensor Cores and cache-blocked GEMM, extra memory traffic from Strassen's 18 temporary sub-matrix additions raises practical wall-clock crossover to n ≈ 1,000–4,000.
- Strassen has slightly weaker componentwise numerical stability than schoolbook matmul for ill-conditioned matrices.
