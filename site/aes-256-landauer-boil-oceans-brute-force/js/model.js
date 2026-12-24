export function log10LandauerJ(keyBits, tempK = 300) {
  const eBit = 1.380649e-23 * Math.max(2.7, tempK) * Math.LN2;
  return keyBits * Math.log10(2) + Math.log10(eBit);
}
