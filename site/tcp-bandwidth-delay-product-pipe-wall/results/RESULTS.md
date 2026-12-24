# Results — TCP Bandwidth-Delay Product Pipe Wall

A 1 Gbps link with 100 ms RTT holds 12.5 MB of data 'in flight' (its Bandwidth-Delay Product). With a classic 64 KB TCP window, throughput caps hard at 5.24 Mbps — wasting 99.5% of the pipe!

- Study ID: Tier 3 #585 (tcp-bandwidth-delay-product-pipe-wall)
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Ignores packet loss (Mathis equation) and slow-start ramp time for short flows.
