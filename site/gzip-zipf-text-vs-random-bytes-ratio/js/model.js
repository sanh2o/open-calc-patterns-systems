export function minRatioPct(bitsPerByte) {
  return (Math.max(0, Math.min(8, bitsPerByte)) / 8) * 100;
}
export function savingsPct(bitsPerByte) {
  return 100 - minRatioPct(bitsPerByte);
}
