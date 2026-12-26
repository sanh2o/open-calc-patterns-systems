# Results — PageRank Power Iteration: Why Damping d = 0.85 Converges Fast

The teleport probability (1−d) puts a hard spectral ceiling on convergence! Residual error shrinks at most by dᵗ = 0.85ᵗ: after 30 iterations error drops below 0.76% — push d = 0.99 and it crawls 15× slower!

- Study ID: Tier 3 #1092 (markov-chain-pagerank-damping-convergence)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Real graphs with dangling zero-outdegree nodes redistribute dangling mass uniformly.
- Modern search combines thousands of signals beyond link rank.
