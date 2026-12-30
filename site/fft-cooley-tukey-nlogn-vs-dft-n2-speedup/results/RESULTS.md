# Results — FFT Speedup (Cooley–Tukey): Turning a 1-Year Audio Job Into 3 Seconds

At N = 1,048,576 samples (2²⁰, ~24 sec of CD audio!), naive DFT burns 1.1 trillion ops — Cooley–Tukey FFT finishes in just 21.0 million ops (52,429× faster!)

- Study ID: Tier 3 #1793 (fft-cooley-tukey-nlogn-vs-dft-n2-speedup)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores constant factors (~5× for complex butterflies) and CPU cache/SIMD layout.
