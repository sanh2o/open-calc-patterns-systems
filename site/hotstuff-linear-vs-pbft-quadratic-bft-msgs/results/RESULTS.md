# Results — HotStuff vs. PBFT Consensus: Cutting Validator Messages From N² to Linear O(N) (#1700)

Classic PBFT sends 2·N² messages per consensus round: at N = 100 validators that hits 20,000 messages, and at N = 1,000 explodes to 2,000,000! Linear HotStuff routes signatures through one leader for just 8,000 messages — a 250× bandwidth slash!

- Study ID: Tier 3 #1700 (hotstuff-linear-vs-pbft-quadratic-bft-msgs)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Star leader carries extra CPU work verifying partial signatures; view changes add temporary overhead.
