export function compute({ hashes = 128, jaccard = 0.50 } = {}) {
  const k = Math.max(4, Math.round(Number.isFinite(Number(hashes)) ? Number(hashes) : 128));
  const j = Math.max(0.01, Math.min(0.99, Number.isFinite(Number(jaccard)) ? Number(jaccard) : 0.50));
  const stdErrPp = Math.sqrt((j * (1 - j)) / k) * 100;
  const band95Pp = 1.96 * stdErrPp;
  const sketchKb = (k * 4) / 1024; // 32-bit hashes
  return { stdErrPp, band95Pp, sketchKb };
}
