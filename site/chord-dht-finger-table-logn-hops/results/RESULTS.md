# Results — Chord & Kademlia DHT Routing: Reaching Any Node Among 1 Billion Peers in Just 15 Hops

By storing exponentially spaced 'finger' pointers at distances 2⁰, 2¹, …, 2^(m−1), a Chord DHT halves remaining ring distance on every hop: across 1,000,000,000 peers, each node keeps just 30 finger entries (a 33-million-fold routing-table shrink!) and completes any lookup in ~15 hops!

- Study ID: Tier 3 #1395 (chord-dht-finger-table-logn-hops)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Under heavy peer churn (nodes joining/leaving every minute), stale finger pointers require O(log² N) background stabilization messages and can cause lookup timeouts.
- Kademlia uses parallel α=3 concurrent queries and k-buckets (k=20) to slash tail latency and survive dropped UDP packets.
