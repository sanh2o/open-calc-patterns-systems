# Results — FFT vs. Naive DFT: The Algorithm That Built Modern Audio

Naive DFT burns ~N² complex multiply-adds while FFT needs just ~5·N·log₂(N)! At N = 65,536 (1.5 s of CD audio!), FFT cuts 4.3 BILLION ops down to 5.2 million — an 819× speedup that powers MP3, Wi-Fi, MRI, and Radar!

- Study ID: Tier 3 #891 (fft-nlogn-vs-dft-n-squared-audio-speedup)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Counts abstract FLOPs; CPU cache misses, SIMD vectorization, and split-radix optimizations shift wall-clock timing slightly.
