# Results — LZ77 Back-Reference Break-Even: Why Replacing 2-Byte Matches Actually Inflates Files

When an LZ77 token spends 3 bytes (15-bit back-distance + 8-bit length + flag), replacing a 2-byte match loses −50% (bloat!), 3 bytes merely breaks even (1.0×), while repeating 12-byte JSON keys compresses 4.0× and 64-byte logs crush straight down by 21.3×!

- Study ID: Tier 3 #1498 (lz77-sliding-window-compression-ratio-limit)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Fixed pointer width omits secondary Huffman/FSE entropy coding (which shrinks DEFLATE/Zstd headers further).
