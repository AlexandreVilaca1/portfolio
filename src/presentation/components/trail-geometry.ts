export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface TrailLayout {
  readonly width: number;
  readonly height: number;
  readonly points: readonly Point[];
  readonly cardTop: number;
  readonly walkedPath: string;
  readonly upcomingPath: string;
}

const STEP_SPACING = 280;
const SIDE_PADDING = 140;
const HEIGHT = 200;
const BASELINE = 100;
const WAVE_AMPLITUDE = 14;
const WAVE_FREQUENCY = 1.7;
const CARD_TOP = BASELINE + WAVE_AMPLITUDE + 46;

export function computeTrailLayout(stepCount: number, minWidth: number): TrailLayout {
  const points = Array.from({ length: stepCount }, (_, index) => ({
    x: SIDE_PADDING + index * STEP_SPACING,
    y: round(BASELINE + WAVE_AMPLITUDE * Math.sin(index * WAVE_FREQUENCY)),
  }));

  const start = { x: 0, y: BASELINE };
  const lastPoint = points.at(-1) ?? start;
  const width = Math.max(lastPoint.x + STEP_SPACING, minWidth);
  const end = { x: width, y: BASELINE };

  return {
    width,
    height: HEIGHT,
    points,
    cardTop: CARD_TOP,
    walkedPath: smoothPath([start, ...points]),
    upcomingPath: smoothPath([lastPoint, end]),
  };
}

function smoothPath(points: readonly Point[]): string {
  return points.reduce((path, point, index) => {
    if (index === 0) {
      return `M ${point.x} ${point.y}`;
    }
    const previous = points[index - 1];
    const midX = (previous.x + point.x) / 2;
    return `${path} C ${midX} ${previous.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
  }, "");
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}
