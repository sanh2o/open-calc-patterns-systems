# Results — Raft Quorum Math: Why a 6-Node Cluster Dies Faster Than 5

Majority quorum = ⌊n/2⌋ + 1, tolerating f = ⌊(n−1)/2⌋ crash failures! Going from 5 → 6 nodes leaves f stuck at 2 while adding 20% more hardware that can fail — and raising split-brain tie risk!

- Study ID: Tier 3 #1091 (raft-quorum-fault-tolerance-odd-vs-even-n)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Correlated outages (shared power rack or bad deploy) defeat independent binomial math.
- Byzantine faults (malicious nodes) require 3f+1 nodes instead of 2f+1.
