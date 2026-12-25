export function eulerPartialSum(theta, nTerms) {
  let sumRe = 1, sumIm = 0;
  let termRe = 1, termIm = 0;
  const path = [{ k: 0, re: 1, im: 0 }];
  for (let k = 1; k <= nTerms; k++) {
    // multiply term by (i * theta) / k
    const nextRe = (-termIm * theta) / k;
    const nextIm = (termRe * theta) / k;
    termRe = nextRe; termIm = nextIm;
    sumRe += termRe; sumIm += termIm;
    path.push({ k, re: sumRe, im: sumIm });
  }
  const err = Math.hypot(sumRe - Math.cos(theta), sumIm - Math.sin(theta));
  return { re: sumRe, im: sumIm, err, path };
}
export function eulerPiResidual(nTerms) {
  const r = eulerPartialSum(Math.PI, nTerms);
  return Math.hypot(r.re + 1, r.im);
}
