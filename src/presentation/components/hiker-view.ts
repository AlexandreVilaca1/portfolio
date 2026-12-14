import hikerMarkup from "../assets/images/hiker.svg?raw";
import { prefersReducedMotion } from "../motion";
import type { Point } from "./trail-geometry";

const WALK_SPEED = 220;
const MAX_WALK_DURATION = 1500;

export type PointAtDistance = (distance: number) => Point;

export class HikerView {
  readonly element: SVGSVGElement;
  private readonly pointAt: PointAtDistance;
  private distance = 0;
  private animationFrame = 0;

  constructor(pointAt: PointAtDistance) {
    this.element = parseSvg(hikerMarkup);
    this.pointAt = pointAt;
  }

  standAt(distance: number): void {
    cancelAnimationFrame(this.animationFrame);
    this.setWalking(false);
    this.distance = distance;
    this.refresh();
  }

  walkTo(target: number, onArrive: () => void): void {
    const start = this.distance;
    const duration = walkDuration(Math.abs(target - start));
    if (duration === 0) {
      this.standAt(target);
      onArrive();
      return;
    }

    cancelAnimationFrame(this.animationFrame);
    this.element.classList.toggle("hiker--facing-left", target < start);
    this.setWalking(true);
    const startTime = performance.now();

    const animate = (now: number): void => {
      const progress = Math.min((now - startTime) / duration, 1);
      this.distance = start + (target - start) * easeInOut(progress);
      this.refresh();

      if (progress < 1) {
        this.animationFrame = requestAnimationFrame(animate);
      } else {
        this.setWalking(false);
        onArrive();
      }
    };

    this.animationFrame = requestAnimationFrame(animate);
  }

  refresh(): void {
    const point = this.pointAt(this.distance);
    this.element.style.left = `${point.x}px`;
    this.element.style.top = `${point.y}px`;
  }

  private setWalking(walking: boolean): void {
    this.element.classList.toggle("hiker--walking", walking);
  }
}

function parseSvg(markup: string): SVGSVGElement {
  const svg = new DOMParser().parseFromString(markup, "image/svg+xml").documentElement;
  if (!(svg instanceof SVGSVGElement)) {
    throw new Error("hiker.svg is not a valid SVG.");
  }
  return svg;
}

function walkDuration(distance: number): number {
  if (prefersReducedMotion()) {
    return 0;
  }
  return Math.min((distance / WALK_SPEED) * 1000, MAX_WALK_DURATION);
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2;
}
