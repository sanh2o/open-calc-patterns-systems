export const GRID_SIZE = 15;
// Fixed L-shaped city obstacle wall so Dijkstra vs A* difference is vivid & deterministic
export const WALLS = new Set([
  '7,2','7,3','7,4','7,5','7,6','7,7','7,8','7,9','7,10','7,11',
  '6,11','5,11','4,11','8,4','9,4','10,4',
]);
export function runSearch(w = 1.0, size = GRID_SIZE) {
  const start = [0, 0], goal = [size - 1, size - 1];
  const key = (x, y) => `${x},${y}`;
  const h = (x, y) => Math.abs(goal[0] - x) + Math.abs(goal[1] - y);
  const open = [[0 + w * h(0, 0), 0, 0, 0]]; // [f, g, x, y]
  const gBest = new Map([[key(0, 0), 0]]);
  const parent = new Map();
  const visited = [];
  const visSet = new Set();
  while (open.length) {
    open.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const [, g, x, y] = open.shift();
    const k = key(x, y);
    if (visSet.has(k)) continue;
    visSet.add(k);
    visited.push([x, y]);
    if (x === goal[0] && y === goal[1]) break;
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
      const nk = key(nx, ny);
      if (WALLS.has(nk)) continue;
      const ng = g + 1;
      if (!gBest.has(nk) || ng < gBest.get(nk)) {
        gBest.set(nk, ng);
        parent.set(nk, [x, y]);
        open.push([ng + w * h(nx, ny), ng, nx, ny]);
      }
    }
  }
  const path = [];
  let cur = goal;
  while (cur && key(cur[0], cur[1]) !== key(0, 0)) {
    path.push(cur);
    cur = parent.get(key(cur[0], cur[1]));
  }
  path.push(start);
  path.reverse();
  return { visited, visitedCount: visited.length, path, pathLen: path.length - 1, found: path.length > 1 };
}
