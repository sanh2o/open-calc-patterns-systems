# Results — QR Code Reed-Solomon Damage Survival

Reed-Solomon (n, k) parity lets QR Level H recover up to ~30% codeword loss — with a razor-sharp cliff where 1 extra corrupted byte drops recovery from 100% to 0%!

- Study ID: Tier 3 #485 (qr-code-reed-solomon-damage-survival)
- Rows written to results/results.csv: 4

## What This Calculation Cannot Say
- Damaging the 3 corner finder patterns breaks scanner alignment before Reed-Solomon decoding even begins.
- Block count n = 100 is an illustrative normalized benchmark; real QR versions interleave multiple RS blocks.
