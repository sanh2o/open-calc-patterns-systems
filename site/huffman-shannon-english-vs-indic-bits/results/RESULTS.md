# Results — Shannon Entropy: English vs Indic & UTF-8 Tax

UTF-8 encodes Latin letters in 8 bits (1 byte) vs 24 bits (3 bytes) for Devanagari and Japanese kana — roughly 5–6× above their ~4.1–5.0 bit/char 1st-order Shannon symbol entropy!

- Study ID: Tier 3 #484 (huffman-shannon-english-vs-indic-bits)
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Unigram entropy presets are illustrative approximations; Devanagari/Japanese syllable density alters bits-per-word comparisons.
- Comparing per codepoint omits combining marks (matras) and multi-codepoint grapheme clusters.
