# Results — B-Tree vs. Binary Tree: Finding 1 Record in 1 Billion in 3 Disk Reads

Across 1 billion rows, a balanced binary tree needs 30 random pointer hops (30 SSD/disk seeks!). A B-tree with branching factor B = 1,000 resolves the exact same lookup in just 3 levels — a 10× I/O collapse!

- Study ID: Tier 3 #991 (b-tree-vs-binary-tree-disk-io-depth-law)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Real B+ trees keep internal nodes lighter and leaf nodes doubly linked for fast range scans.
- Ignores buffer-pool caching of upper tree levels.
