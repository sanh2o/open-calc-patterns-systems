export function uniformBits(alphabetSize) {
  return Math.log2(Math.max(2, alphabetSize));
}
export function utf8Bits(bytesPerChar) {
  return Math.max(1, bytesPerChar) * 8;
}
export function encodingTax(utf8Bytes, entropyBits) {
  return utf8Bits(utf8Bytes) / Math.max(0.1, entropyBits);
}
