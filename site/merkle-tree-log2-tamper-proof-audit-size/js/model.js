export function merkleHashes(n) {
  return n <= 1 ? 0 : Math.ceil(Math.log2(n));
}
export function merkleBytes(n, hashBytes = 32) {
  return merkleHashes(n) * hashBytes;
}
