# Results — Sub-Bit Compression: Beating Huffman 12×

Binary entropy H(0.99) is exact 0.0808 bits/symbol! Integer Huffman codes hit a hard 1.00 bit/symbol wall — wasting 12.4× more space than Shannon’s floor, which arithmetic coding / ANS hit directly!

- Study ID: Tier 3 #643 (arithmetic-coding-sub-bit-symbol-pack)
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Memoryless i.i.d. binary source; ignores inter-symbol correlations exploited by LZ/context models.
