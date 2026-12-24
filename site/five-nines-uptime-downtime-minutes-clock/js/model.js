export function downtimeMinYear(avail) {
  return (1 - Math.max(0, Math.min(1, avail))) * 365.25 * 24 * 60;
}
export function seriesAvail(avail, hops = 1) {
  return Math.pow(Math.max(0, Math.min(1, avail)), Math.max(1, hops));
}
export function parallelAvail(avail, replicas = 1) {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, avail)), Math.max(1, replicas));
}
