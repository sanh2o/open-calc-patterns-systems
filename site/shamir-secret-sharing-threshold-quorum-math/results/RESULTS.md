# Results — Shamir's (k, n) Secret Sharing: How Splitting a Key Cuts Both Theft and Loss Risk 43x

Encoding a secret as the y-intercept of a degree-(k−1) polynomial ensures k−1 stolen shares reveal literally ZERO bits of information! At 5% per-custodian risk, a 3-of-5 Shamir quorum slashes BOTH breach risk and permanent-loss risk from 5.0% down to 0.116% — a simultaneous 43x safety leap!

- Study ID: Tier 3 #1291 (shamir-secret-sharing-threshold-quorum-math)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes independent custodian failures; storing all shares in the same cloud account or fire zone destroys independence via correlated failure.
- Basic Shamir does not detect a maliciously corrupted share during reconstruction without Verifiable Secret Sharing (Feldman/Pedersen VSS).
