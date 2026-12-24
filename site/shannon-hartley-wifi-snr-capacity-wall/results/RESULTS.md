# Results — Shannon–Hartley Wi-Fi Power-vs-Bandwidth Wall

Shannon’s exact ceiling C = B·log₂(1 + SNR) puts bandwidth OUTSIDE the log and power INSIDE: on a 20 MHz channel at 20 dB SNR (133 Mbps), doubling power adds only +20 Mbps (+15%), while doubling bandwidth jumps to 266 Mbps (+100%)!

- Study ID: Tier 3 #589 (shannon-hartley-wifi-snr-capacity-wall)
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Single-stream AWGN ceiling; real Wi-Fi uses MIMO spatial streams and carries ~30–50% MAC overhead.
