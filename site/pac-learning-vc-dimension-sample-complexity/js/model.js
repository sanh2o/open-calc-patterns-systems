export function compute({ vcDim = 10, errPct = 5, failPct = 5 } = {}) {
  const d = Math.max(1, Number.isFinite(Number(vcDim)) ? Number(vcDim) : 10);
  const eps = Math.max(0.002, Math.min(0.4, (Number.isFinite(Number(errPct)) ? Number(errPct) : 5) / 100));
  const delta = Math.max(0.0001, Math.min(0.5, (Number.isFinite(Number(failPct)) ? Number(failPct) : 5) / 100));
  // Standard clean realizable PAC / VC sample-complexity scaling (leading term)
  const samples = Math.ceil((d + Math.log(1 / delta)) / eps);
  const agnosticMult = Math.ceil((d + Math.log(1 / delta)) / (eps * eps));
  return { samples, agnosticMult, samplesPerVc: samples / d, logSamples: Math.log10(samples) };
}
