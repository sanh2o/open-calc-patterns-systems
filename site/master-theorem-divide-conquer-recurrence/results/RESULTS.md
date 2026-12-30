# Results — Master Theorem: Exact Growth Exponent of Divide-and-Conquer Algorithms

Splitting into a subproblems of size n/b sets critical exponent log_b(a): Merge Sort (a=2, b=2) sits at n¹·log n, Karatsuba (a=3, b=2) hits n^1.585, and Strassen matrix multiply (a=7, b=2) beats naive n³ down to n^2.807!

- Study ID: Tier 3 #1792 (master-theorem-divide-conquer-recurrence)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Standard 3-case version assumes polynomial combine work without irregular gaps.
