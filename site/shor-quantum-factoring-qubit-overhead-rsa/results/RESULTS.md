# Results — Shor's Algorithm Surface-Code Tax: Why Breaking RSA-2048 Needs Millions of Physical Qubits

Under the surface code (threshold p_th = 1%), suppressing logical error across RSA-2048's ~3 billion Toffoli gates at physical gate noise p = 0.1% demands code distance d = 23 (1,058 physical qubits per logical qubit) — inflating 6,144 logical qubits into ~6.5 million physical qubits (and 72.9 million if p rises to 0.5%)!

- Study ID: Tier 3 #1392 (shor-quantum-factoring-qubit-overhead-rsa)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Magic-state distillation factories add routing footprint and time-space trade-offs (e.g. Gidney 2021 achieved 20M qubits at 8 hours, later improved via yoked surface codes to <1M over ~1 week).
- Higher-rate qLDPC codes could shrink the 2d² physical-per-logical multiplier if long-range qubit connectivity is achieved in hardware.
