# Results — RAID-5 Rebuild Unrecoverable Read Cliff

At a consumer URE rate of 10⁻¹⁴ per bit, reading 12 TB (9.6 × 10¹³ bits) during a RAID-5 rebuild carries a 61.7% probability of hitting at least one unrecoverable read error!

- Study ID: Tier 3 #584 (raid-rebuild-ure-silent-failure-cliff)
- Rows written to results/results.csv: 7

## What This Calculation Cannot Say
- Uses datasheet worst-case URE bounds; modern filesystems retry sectors and real-world rates vary by age.
