# Results — Byzantine Fault Tolerance (3f + 1): Why Tolerating 1 Liar Needs 4 Nodes, Not 3

To survive f offline nodes, a quorum can wait for at most (n − f) replies. Two quorums of size (n − f) overlap in (n − 2f) nodes — and to beat f lying traitors inside that overlap, you MUST have n − 2f ≥ f + 1 ⇒ n ≥ 3f + 1! Meanwhile all-to-all PBFT messages scale quadratically as 2·n·(n−1)!

- Study ID: Tier 3 #1191 (pbft-byzantine-quorum-3f-plus-1-threshold)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Covers normal-case PBFT; view-change leader failure adds O(n³) overhead in classic PBFT.
- Requires partial synchrony for liveness (FLP impossibility holds under pure asynchrony).
