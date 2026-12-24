# Results — LLM Context Length Tax: KV-Cache VRAM Explosion

Exact KV-cache memory = 2 · L · H_kv · d_head · seq · batch · bytes! For a 70B FP16 model with classic MHA (64 KV heads), 128K context explodes to 335.5 GB per single user — GQA (8 KV heads) shrinks it exact 8× down to 41.9 GB!

- Study ID: Tier 3 #764 (gpu-kv-cache-context-length-vram-explosion)
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Exact raw cache size ignoring PagedAttention block fragmentation (~2–5%) and activation scratchpads.
