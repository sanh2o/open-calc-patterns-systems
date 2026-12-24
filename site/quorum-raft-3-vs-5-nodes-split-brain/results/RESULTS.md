# Results — Why Consensus Loves 3 & 5 Nodes, Never 4

Both N = 3 and N = 4 tolerate only f = 1 dead node (quorum = 2 vs 3). Adding node #4 adds a fourth machine that can fail while giving ZERO extra fault tolerance — always pick odd cluster sizes (3, 5, 7)!

- Study ID: Tier 3 #586 (quorum-raft-3-vs-5-nodes-split-brain)
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Assumes independent crash faults (not Byzantine faults, which require 3f + 1 nodes).
