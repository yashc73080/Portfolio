/**
 * Small traveling salesperson solver for the hero map: Christofides'
 * algorithm (spanning tree, minimum matching, Euler tour, shortcuts)
 * followed by a 2-opt pass that removes any leftover crossings.
 */
export interface Point {
  x: number;
  y: number;
}

/** The exact matching step is exponential, so keep the problem small. */
export const MAX_STOPS = 16;

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export function tourLength(points: readonly Point[], order: readonly number[]) {
  return order.reduce(
    (sum, stop, i) =>
      sum + distance(points[stop], points[order[(i + 1) % order.length]]),
    0,
  );
}

type Edge = [number, number];

/** Prim's algorithm. */
function spanningTree(points: readonly Point[]): Edge[] {
  const best = points.map((p) => ({ cost: distance(points[0], p), from: 0 }));
  const inTree = points.map((_, i) => i === 0);
  const edges: Edge[] = [];
  while (edges.length < points.length - 1) {
    let next = -1;
    for (let i = 0; i < points.length; i++) {
      if (!inTree[i] && (next < 0 || best[i].cost < best[next].cost)) next = i;
    }
    inTree[next] = true;
    edges.push([best[next].from, next]);
    points.forEach((p, i) => {
      const cost = distance(points[next], p);
      if (!inTree[i] && cost < best[i].cost) best[i] = { cost, from: next };
    });
  }
  return edges;
}

/** Exact minimum-weight perfect matching, by dynamic programming over subsets. */
function minimumMatching(points: readonly Point[], nodes: number[]): Edge[] {
  const full = (1 << nodes.length) - 1;
  const cost = new Float64Array(full + 1).fill(Infinity);
  const pick = new Int32Array(full + 1);
  cost[0] = 0;
  for (let mask = 0; mask < full; mask++) {
    if (cost[mask] === Infinity) continue;
    let a = 0;
    while (mask & (1 << a)) a++;
    for (let b = a + 1; b < nodes.length; b++) {
      if (mask & (1 << b)) continue;
      const next = mask | (1 << a) | (1 << b);
      const total = cost[mask] + distance(points[nodes[a]], points[nodes[b]]);
      if (total < cost[next]) {
        cost[next] = total;
        pick[next] = (a << 8) | b;
      }
    }
  }
  const edges: Edge[] = [];
  for (let mask = full; mask; ) {
    const a = pick[mask] >> 8;
    const b = pick[mask] & 255;
    edges.push([nodes[a], nodes[b]]);
    mask &= ~((1 << a) | (1 << b));
  }
  return edges;
}

/** Hierholzer's algorithm, skipping stops that were already visited. */
function shortcutEulerTour(count: number, edges: Edge[]): number[] {
  const adjacent: number[][] = Array.from({ length: count }, () => []);
  edges.forEach(([a, b], id) => {
    adjacent[a].push(id);
    adjacent[b].push(id);
  });
  const used = new Set<number>();
  const stack = [0];
  const tour: number[] = [];
  while (stack.length) {
    const here = stack[stack.length - 1];
    const id = adjacent[here].pop();
    if (id === undefined) {
      tour.push(stack.pop()!);
    } else if (!used.has(id)) {
      used.add(id);
      stack.push(edges[id][0] === here ? edges[id][1] : edges[id][0]);
    }
  }
  return Array.from(new Set(tour));
}

function twoOpt(points: readonly Point[], order: number[]): number[] {
  const n = order.length;
  let improved = true;
  while (improved) {
    improved = false;
    for (let i = 0; i < n - 1; i++) {
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        const [a, b, c, d] = [
          points[order[i]],
          points[order[i + 1]],
          points[order[j]],
          points[order[(j + 1) % n]],
        ];
        const gain =
          distance(a, b) + distance(c, d) - distance(a, c) - distance(b, d);
        if (gain > 1e-6) {
          const middle = order.slice(i + 1, j + 1).reverse();
          order.splice(i + 1, middle.length, ...middle);
          improved = true;
        }
      }
    }
  }
  return order;
}

/** Returns the order to visit `points` in. The loop closes back on the first stop. */
export function solveRoute(points: readonly Point[]): number[] {
  if (points.length < 4) return points.map((_, i) => i);
  const tree = spanningTree(points);
  const degree = points.map(() => 0);
  tree.forEach(([a, b]) => {
    degree[a]++;
    degree[b]++;
  });
  const odd = points.map((_, i) => i).filter((i) => degree[i] % 2 === 1);
  const matching = minimumMatching(points, odd);
  const order = twoOpt(
    points,
    shortcutEulerTour(points.length, [...tree, ...matching]),
  );
  const start = order.indexOf(0);
  return [...order.slice(start), ...order.slice(0, start)];
}
