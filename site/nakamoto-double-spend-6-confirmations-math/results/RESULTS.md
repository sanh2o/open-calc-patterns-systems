# Results — Why Bitcoin Waits 6 Confirmations: Exact Nakamoto Double-Spend Gambler's Ruin Math

Satoshi Nakamoto's 2008 Section 11 Poisson–Gambler's Ruin equation shows a 10% attacker has a 20.5% chance to reverse a 1-confirmation payment — wait 6 confirmations (~60 min) and attack odds plunge 840x to 0.024%! Yet against a 30% attacker, 6 confirmations STILL leaves a dangerous 13.2% double-spend risk (requiring 24 blocks for <0.1%)!

- Study ID: Tier 3 #1300 (nakamoto-double-spend-6-confirmations-math)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Grunspan & Pérez-Marco (2017) refined Nakamoto's Poisson approximation to an exact regularized incomplete beta distribution (negative binomial), giving slightly higher odds at very small z (1–2).
- Ignores economic miner incentives, selfish-mining strategies, and exchange-level chain-reorg alerts.
