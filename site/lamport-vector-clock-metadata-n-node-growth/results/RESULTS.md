# Results — Vector-Clock Metadata Tax: Why 1,000 Microservices Burn 8 KB per Tiny RPC

Under the exact Charron–Bost theorem, NO causal vector-clock scheme can beat N integer slots per message! At 8 bytes/entry, a 10-node cluster adds just 80 B — yet at 1,000 nodes every tiny 500 B heartbeat bloats to 8,500 B (94.1% pure metadata overhead!), forcing Dynamo/Cassandra to cap versions!

- Study ID: Tier 3 #1497 (lamport-vector-clock-metadata-n-node-growth)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Tracks dense fixed-width vector entries; sparse delta-compressed encodings shrink headers when only a few writers touch each key.
