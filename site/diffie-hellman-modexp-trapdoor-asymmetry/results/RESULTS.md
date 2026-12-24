# Results — Diffie–Hellman: 3,000 Steps vs Heat Death

Square-and-multiply computes g^e mod p in ~1.5 · b operations (~3,072 steps for a 2,048-bit key!). Meanwhile naive discrete-log brute force grows as 2^b — outliving the universe exponentially!

- Study ID: Tier 3 #648 (diffie-hellman-modexp-trapdoor-asymmetry)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Shows naive O(2^b) search; Pollard's rho cuts generic group search to O(2^(b/2)), and GNFS runs sub-exponentially on integers.
