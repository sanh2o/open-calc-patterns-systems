# Results — GPU Roofline Math: Why AI Tokens Stall at 1% FLOPS

H100 BF16 ridge point = 989 TFLOPS ÷ 3.35 TB/s = 295 FLOPs/byte! Batch-1 LLM decode runs at Arithmetic Intensity AI ≈ 1 FLOP/byte — memory-bandwidth starved at 3.35 TFLOPS (exact 0.34% utilization!)

- Study ID: Tier 3 #762 (roofline-model-memory-bound-vs-compute-ai)
- Rows written to results/results.csv: 8

## What This Calculation Cannot Say
- Ideal peak specs omitting L2 cache hits, kernel launch overhead, and collective NVLink communication.
