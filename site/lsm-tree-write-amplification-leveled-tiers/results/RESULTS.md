# Results — LSM-Tree Write Amplification: Why SSDs Write 30× Your Bytes

Leveled compaction (RocksDB / LevelDB) with fanout T = 10 across L = 4 levels writes ~T·L/2 to T·L = 20–40× logical bytes! Size-tiered compaction slashes WA down to ~L (4–6×) — trading extra read & space amplification!

- Study ID: Tier 3 #1097 (lsm-tree-write-amplification-leveled-tiers)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Skewed hot keys that overwrite inside L0 reduce real compaction WA sharply.
- Bloom filters cut read amplification far below naive L-file lookups.
