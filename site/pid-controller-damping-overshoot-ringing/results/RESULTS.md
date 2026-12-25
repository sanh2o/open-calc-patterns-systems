# Results — PID Damping Ratio: Overshoot vs. Sluggish Settling

Classic 2nd-order step response obeys overshoot M_p = exp(−πζ / √(1−ζ²))! At ζ = 0.20 (bouncy), it slams +52.7% past target! At ζ = 0.707 (Butterworth sweet spot), overshoot drops to just 4.3% — and at ζ = 1.0 (critical damping), it lands dead-on with 0% bounce!

- Study ID: Tier 3 #900 (pid-controller-damping-overshoot-ringing)
- Bundled hub: sanh2o/open-calc-patterns-systems
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Linear ideal model; real actuators saturate (windup!), suffer transport delay, and amplify sensor noise under derivative gain.
