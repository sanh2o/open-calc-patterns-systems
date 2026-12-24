# Results — Martingale Doubling: Why 'Sure-Win' Bets Blow Up

Exponential doubling hits a brutal brick wall: starting at 1 unit, a modest 10-loss streak demands a 1,024-unit wager (2,047 units risked!) just to win back ONE single unit! Over 100 winning-profit cycles on a fair coin, bust probability is ~10% — and European roulette’s 18/37 edge makes expected profit strictly NEGATIVE!

- Study ID: Tier 3 #695 (martingale-doubling-table-limit-bankrupt)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Single-cycle calculation; repeated sessions multiply cumulative bust probability as 1 − (1 − q^k)^M.
