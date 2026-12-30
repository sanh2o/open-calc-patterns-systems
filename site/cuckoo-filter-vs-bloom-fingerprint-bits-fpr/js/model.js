export function compute({ logEps = 3 } = {}) {
  const k = Math.max(1, Math.min(12, Number.isFinite(Number(logEps)) ? Number(logEps) : 3));
  const eps = Math.pow(10, -k);
  const bloomBits = 1.4427 * Math.log2(1 / eps); // exact (log2 e)^2 * ln(1/eps)
  const cuckooBits = (Math.log2(1 / eps) + 3) / 0.95; // Fan et al. 2014 bucket-size-4 95% load
  const savedBits = bloomBits - cuckooBits;
  return { bloomBits, cuckooBits, savedBits, cuckooWins: savedBits > 0 ? 1 : 0 };
}
