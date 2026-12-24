export function uniformGapM(extraM) {
  return Math.max(0, extraM) / (2 * Math.PI);
}
export function tentPoleHeightM(radiusM, extraM) {
  // Approximate height h when rope is lifted at a single point: small-angle h ≈ (3 * R * extraM^2 / 4)^(1/3)... Wait exact:
  // Half-excess d/2 = R(tan(a) - a) ≈ R a^3 / 3 => a = (1.5 * extraM / R)^(1/3); h = R(sec(a) - 1)
  if (extraM <= 0 || radiusM <= 0) return 0;
  const a = Math.cbrt((1.5 * extraM) / radiusM);
  return radiusM * (1 / Math.cos(Math.min(1.4, a)) - 1);
}
