export function shannonMbps(bwMhz, snrDb) {
  const snrLin = Math.pow(10, snrDb / 10);
  return Math.max(0, bwMhz) * Math.log2(1 + snrLin);
}
