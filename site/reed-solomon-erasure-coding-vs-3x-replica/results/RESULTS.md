# Results — Reed–Solomon Erasure Coding: More Reliability at Half the Disks

Classic 3× replication pays 3.00× raw disk and survives just 2 simultaneous failures! Reed–Solomon RS(10,4) pays only 1.40× raw disk (53% LESS storage!) while surviving ANY 4 dead drives simultaneously!

- Study ID: Tier 3 #1099 (reed-solomon-erasure-coding-vs-3x-replica)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Rebuilding one failed drive costs k× read bandwidth and CPU vs. copying a single replica.
- Tail correlation (rack/power loss) dominates real cloud durability.
