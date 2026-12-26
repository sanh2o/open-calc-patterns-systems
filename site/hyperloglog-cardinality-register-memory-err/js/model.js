export function hllRegisters(p) {
  return 1 << p;
}
export function hllMemoryKb(p, bitsPerReg = 6) {
  return (hllRegisters(p) * bitsPerReg) / (8 * 1024);
}
export function hllRelErrorPct(p) {
  return (1.04 / Math.sqrt(hllRegisters(p))) * 100;
}
export function exactSetMb(uniqueIds, bytesPerId = 16) {
  return (uniqueIds * bytesPerId) / (1024 * 1024);
}
