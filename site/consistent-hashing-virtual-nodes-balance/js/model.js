function fnv1a(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}
export function ringLoadStats(servers = 8, vnodes = 64) {
  const ring = [];
  for (let s = 0; s < servers; s++) {
    for (let v = 0; v < vnodes; v++) {
      ring.push({ pos: fnv1a(`node-${s}-vn-${v}`) / 4294967296, s });
    }
  }
  ring.sort((a, b) => a.pos - b.pos);
  const load = new Array(servers).fill(0);
  for (let i = 0; i < ring.length; i++) {
    const prev = i === 0 ? ring[ring.length - 1].pos - 1 : ring[i - 1].pos;
    load[ring[i].s] += ring[i].pos - prev;
  }
  const mean = 1 / servers;
  const variance = load.reduce((acc, l) => acc + (l - mean) * (l - mean), 0) / servers;
  return { maxRatio: Math.max(...load) / mean, minRatio: Math.min(...load) / mean, cv: Math.sqrt(variance) / mean };
}
export function moduloReshuffleFraction(k) {
  return k / (k + 1);
}
export function consistentReshuffleFraction(k) {
  return 1 / (k + 1);
}
