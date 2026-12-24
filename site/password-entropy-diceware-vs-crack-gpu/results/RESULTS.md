# Results — Password Entropy: Diceware vs GPU Crack Cliff

At 100 billion guesses/s (fast offline GPU hash rig), 8 random lowercase letters (37.6 bits) fall in ~1.0 second and 8 full ASCII symbols (52.6 bits) fall in ~9.2 hours — while 6 Diceware words (77.5 bits) take ~35,000 years!

- Study ID: Tier 3 #481 (password-entropy-diceware-vs-crack-gpu)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes purely uniform random selection; human-picked words, birthdays, and patterns collapse entropy drastically.
- Offline attack rates vary wildly by hash algorithm (SHA-256 vs bcrypt/Argon2id).
