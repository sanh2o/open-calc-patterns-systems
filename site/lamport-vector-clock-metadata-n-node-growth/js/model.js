export function compute({ nodesN, payloadB, bytesPerEntry }) {
  const N = Math.max(2, Math.round(Number(nodesN)));
  const pay = Math.max(64, Number(payloadB));
  const bpe = Math.max(4, Number(bytesPerEntry));
  const headerB = N * bpe;
  const totalB = pay + headerB;
  const overheadPct = (headerB / totalB) * 100;
  const bloatMult = totalB / pay;
  return { headerB, totalB, overheadPct, bloatMult };
}
