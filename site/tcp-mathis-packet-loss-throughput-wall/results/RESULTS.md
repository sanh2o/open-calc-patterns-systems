# Results — The TCP Mathis Packet-Loss Wall: How 0.1% Packet Loss Crushes a 1 Gbps Pipe to 4.5 Mbps

Under the exact Mathis AIMD sawtooth law BW = (MSS / RTT)·√(1.5 / p), a single TCP flow over a 100 ms transoceanic link (1,460 B MSS) with just 0.1% packet loss collapses to 4.52 Mbps — leaving 99.55% of a 1 Gbps fiber pipe completely empty! Filling 1 Gbps at 100 ms demands loss below 0.000002% (1 drop per 50 million packets)!

- Study ID: Tier 3 #1296 (tcp-mathis-packet-loss-throughput-wall)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Applies to classic AIMD TCP Reno; Linux CUBIC scales as p^(−3/4) (better at low loss), and BBR ignores isolated non-congestion packet drops.
- Severe loss (>2%) triggers retransmission timeouts (RTO) covered by the extended Padhye equation, reducing speed even further.
