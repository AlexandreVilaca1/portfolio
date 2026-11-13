import type { TrailStep } from "../../domain/entities/TrailStep";
import { formatMonthYear, toYearMonth } from "../formatters/formatMonthYear";
import { computeTrailLayout, type Point, type TrailLayout } from "./trailGeometry";

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

export class TrailView {
  private readonly container: HTMLElement;
  private steps: readonly TrailStep[] = [];

  constructor(container: HTMLElement) {
    this.container = container;
    new ResizeObserver(() => this.draw()).observe(container);
  }

  render(steps: readonly TrailStep[]): void {
    this.steps = steps;
    this.draw();
  }

  private draw(): void {
    const layout = computeTrailLayout(this.steps.length, this.container.clientWidth);

    const track = document.createElement("div");
    track.className = "trail__track";
    track.style.width = `${layout.width}px`;
    track.style.height = `${layout.height}px`;
    track.append(createLine(layout), createStepList(this.steps, layout.points));

    this.container.replaceChildren(track);
  }
}

function createLine(layout: TrailLayout): SVGSVGElement {
  const svg = document.createElementNS(SVG_NAMESPACE, "svg");
  svg.setAttribute("class", "trail__line");
  svg.setAttribute("width", String(layout.width));
  svg.setAttribute("height", String(layout.height));
  svg.setAttribute("aria-hidden", "true");
  svg.append(
    createPath(layout.walkedPath, "trail__path"),
    createPath(layout.upcomingPath, "trail__path trail__path--upcoming"),
  );
  return svg;
}

function createPath(definition: string, className: string): SVGPathElement {
  const path = document.createElementNS(SVG_NAMESPACE, "path");
  path.setAttribute("d", definition);
  path.setAttribute("class", className);
  return path;
}

function createStepList(steps: readonly TrailStep[], points: readonly Point[]): HTMLOListElement {
  const list = document.createElement("ol");
  list.className = "trail__steps";
  list.append(...steps.map((step, index) => createStepMarker(step, points[index])));
  return list;
}

function createStepMarker(step: TrailStep, point: Point): HTMLLIElement {
  const item = document.createElement("li");
  item.className = "trail-step";
  item.style.left = `${point.x}px`;
  item.style.top = `${point.y}px`;

  const date = document.createElement("time");
  date.className = "trail-step__date";
  date.dateTime = toYearMonth(step.startDate);
  date.textContent = formatMonthYear(step.startDate);

  const dot = document.createElement("span");
  dot.className = "trail-step__dot";

  item.append(date, dot);
  return item;
}
