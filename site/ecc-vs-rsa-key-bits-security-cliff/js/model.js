function gnfsSecBits(rsaBits) {
  const lnN = rsaBits * Math.LN2;
  const c = Math.cbrt(64 / 9); // ~1.923
  const log2Work = (c * Math.cbrt(lnN) * Math.pow(Math.log(lnN), 2 / 3)) / Math.LN2;
  return log2Work - 7.5; // NIST SP 800-57 / RFC 3766 calibration constant
}
export function compute({ secBits, handshakesM }) {
  const S = Math.max(64, Math.min(256, Number(secBits)));
  const hsM = Math.max(1, Number(handshakesM));
  const eccBits = 2 * S;
  let lo = 512, hi = 40000;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (gnfsSecBits(mid) < S) lo = mid; else hi = mid;
  }
  const rsaBits = Math.round((lo + hi) / 2);
  const keyRatio = rsaBits / eccBits;
  const dailySavedGb = (hsM * 1e6 * (rsaBits - eccBits) / 8) / 1e9;
  return { eccBits, rsaBits, keyRatio, dailySavedGb };
}
