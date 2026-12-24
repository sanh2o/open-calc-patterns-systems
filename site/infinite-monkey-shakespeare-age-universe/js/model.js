export const LOG10_T_UNIV_S = Math.log10(4.355e17);
export function log10Keystrokes(len, alphabet = 27) {
  return Math.max(0, len) * Math.log10(Math.max(2, alphabet));
}
export function log10UniverseAges(len, alphabet = 27, keysPerSec = 1e9) {
  return log10Keystrokes(len, alphabet) - Math.log10(Math.max(1, keysPerSec)) - LOG10_T_UNIV_S;
}
