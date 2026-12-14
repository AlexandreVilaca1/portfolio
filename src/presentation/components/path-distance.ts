const SEARCH_ITERATIONS = 30;

export function distanceAtX(path: SVGPathElement, x: number): number {
  let low = 0;
  let high = path.getTotalLength();

  for (let iteration = 0; iteration < SEARCH_ITERATIONS; iteration++) {
    const middle = (low + high) / 2;
    if (path.getPointAtLength(middle).x < x) {
      low = middle;
    } else {
      high = middle;
    }
  }

  return (low + high) / 2;
}
