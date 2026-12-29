# Results — Dynamo Quorum Math (R + W > N): Trading Read Speed, Write Speed & Consistency

By the Pigeonhole Principle, any read quorum R and write quorum W MUST share at least (R + W − N) overlapping replicas! Setting R + W > N forces every read to see the latest write version — while letting read-heavy apps pick fast R = 1, W = N (or balanced R = 3, W = 3)!

- Study ID: Tier 3 #1198 (paxos-quorum-grid-read-write-r-plus-w)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Sloppy quorums (hinted handoff) and concurrent clock skew can still serve stale reads unless read-repair / leader consensus is enforced.
- Assumes uniform equal-weight replicas.
