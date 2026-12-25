export function gnfsSecurityBits(rsaBits) {
  // Classical GNFS complexity L_N[1/3, (64/9)^(1/3)] expressed in log2(ops)
  const b = Math.max(64, rsaBits);
  const lnN = b * Math.LN2;
  const c = Math.pow(64 / 9, 1 / 3);
  const lnOps = c * Math.pow(lnN, 1 / 3) * Math.pow(Math.log(lnN), 2 / 3);
  return lnOps / Math.LN2;
}
export function eccBitsForSecurity(secBits) {
  return 2 * secBits; // Pollard's rho O(2^(b/2))
}
