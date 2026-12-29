# Results — Ring-AllReduce vs. Tree & Parameter Server: Why Distributed LLM Training Scales Without Bottlenecks

On 64 GPUs syncing 1,000 MB at 50 GB/s (15 μs hop latency), a central Parameter Server stalls for 2,520 ms (linear O(N) bottleneck!), Binary-Tree AllReduce takes 240 ms (O(log N)), while bandwidth-optimal Ring-AllReduce finishes in just 41.3 ms — a 61× speedup that barely changes from 8 to 256 GPUs!

- Study ID: Tier 3 #1394 (ring-allreduce-vs-tree-gpu-bandwidth-cliff)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Hierarchical fabrics (NVLink intra-node + InfiniBand inter-node) combine fast intra-node reductions with inter-node double binary trees (NCCL 2.4+).
- AllReduce latency is partially hidden in practice by overlapping backward-pass compute with gradient bucketing.
