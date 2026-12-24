export function netGW(ehPerSec, jPerTH) {
  return (Math.max(0, ehPerSec) * Math.max(0, jPerTH)) / 1000;
}
export function netTWhYr(ehPerSec, jPerTH) {
  return netGW(ehPerSec, jPerTH) * 8.76;
}
