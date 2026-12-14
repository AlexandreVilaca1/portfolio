import type { TrailStep } from "../../domain/entities/trail-step";
import { formatMonthYear, toYearMonth } from "../formatters/format-month-year";
import { formatPeriodEnd } from "../formatters/format-period";
import { HikerView } from "./hiker-view";
import { distanceAtX } from "./path-distance";
import { TrailCard } from "./trail-card";
import { computeTrailLayout, type Point, type TrailLayout } from "./trail-geometry";

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const TRACK_BOTTOM_PADDING = 24;

export class TrailView {
  private readonly container: HTMLElement;
  private readonly hiker = new HikerView((distance) => this.pointAtDistance(distance));
  private steps: readonly TrailStep[] = [];
  private track: HTMLElement | null = null;
  private stepItems: readonly HTMLLIElement[] = [];
  private cards: readonly TrailCard[] = [];
  private walkedPath: SVGPathElement | null = null;
  private stepDistances: readonly number[] = [];
  private activeIndex: number | null = 0;
  private openIndex: number | null = null;
  private drawnWidth = -1;
  private minTrackHeight = 0;
  private cardTop = 0;

  constructor(container: HTMLElement) {
    this.container = container;
    new ResizeObserver(() => {
      if (this.container.clientWidth !== this.drawnWidth) {
        this.draw();
      }
    }).observe(container);
    document.fonts.ready.then(() => this.fitTrackHeight());
  }

  render(steps: readonly TrailStep[]): void {
    this.steps = steps;
    this.draw();
    this.hiker.standAt(this.stepDistances[0] ?? 0);
  }

  private draw(): void {
    this.drawnWidth = this.container.clientWidth;
    const layout = computeTrailLayout(this.steps.length, this.drawnWidth);
    const walkedPath = createPath(layout.walkedPath, "trail__path");

    this.cards = this.steps.map((step, index) => new TrailCard(step, () => this.toggleCard(index)));
    this.stepItems = this.steps.map((step, index) =>
      createStepItem(step, layout.points[index], layout.cardTop, this.cards[index], () =>
        this.walkToStep(index, () => this.openCard(index)),
      ),
    );

    const list = document.createElement("ol");
    list.className = "trail__steps";
    list.append(...this.stepItems);

    const track = document.createElement("div");
    track.className = "trail__track";
    track.style.width = `${layout.width}px`;
    track.style.height = `${layout.height}px`;
    track.append(createLine(layout, walkedPath), list);
    if (this.steps.length > 0) {
      track.append(this.hiker.element);
    }

    this.container.replaceChildren(track);

    this.track = track;
    this.walkedPath = walkedPath;
    this.stepDistances = layout.points.map((point) => distanceAtX(walkedPath, point.x));
    this.hiker.refresh();
    this.minTrackHeight = layout.height;
    this.cardTop = layout.cardTop;
    this.highlight(this.activeIndex);
    this.cards.forEach((card, index) => card.setOpen(index === this.openIndex, false));
    this.fitTrackHeight();
  }

  private fitTrackHeight(): void {
    if (!this.track) {
      return;
    }
    const tallestCard = Math.max(0, ...this.cards.map((card) => card.measureOpenHeight()));
    const contentHeight = this.cardTop + tallestCard + TRACK_BOTTOM_PADDING;
    this.track.style.height = `${Math.max(this.minTrackHeight, contentHeight)}px`;
  }

  private toggleCard(index: number): void {
    if (this.openIndex === index) {
      this.openCard(null);
      return;
    }
    this.openCard(index);
    this.walkToStep(index);
  }

  private openCard(index: number | null): void {
    this.openIndex = index;
    this.cards.forEach((card, cardIndex) => card.setOpen(cardIndex === index));
  }

  private walkToStep(index: number, onArrive?: () => void): void {
    const distance = this.stepDistances[index];
    if (distance === undefined) {
      return;
    }
    this.highlight(null);
    this.hiker.walkTo(distance, () => {
      this.highlight(index);
      onArrive?.();
    });
  }

  private highlight(index: number | null): void {
    this.activeIndex = index;
    this.stepItems.forEach((item, itemIndex) => {
      const active = itemIndex === index;
      item.classList.toggle("trail-step--active", active);
      if (active) {
        item.setAttribute("aria-current", "step");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  }

  private pointAtDistance(distance: number): Point {
    const point = this.walkedPath?.getPointAtLength(distance);
    return point ? { x: point.x, y: point.y } : { x: 0, y: 0 };
  }
}

function createLine(layout: TrailLayout, walkedPath: SVGPathElement): SVGSVGElement {
  const svg = document.createElementNS(SVG_NAMESPACE, "svg");
  svg.setAttribute("class", "trail__line");
  svg.setAttribute("width", String(layout.width));
  svg.setAttribute("height", String(layout.height));
  svg.setAttribute("aria-hidden", "true");
  svg.append(walkedPath, createPath(layout.upcomingPath, "trail__path trail__path--upcoming"));
  return svg;
}

function createPath(definition: string, className: string): SVGPathElement {
  const path = document.createElementNS(SVG_NAMESPACE, "path");
  path.setAttribute("d", definition);
  path.setAttribute("class", className);
  return path;
}

function createStepItem(
  step: TrailStep,
  point: Point,
  cardTop: number,
  card: TrailCard,
  onSelect: () => void,
): HTMLLIElement {
  const item = document.createElement("li");
  item.className = "trail-step";
  item.style.left = `${point.x}px`;
  item.style.top = `${point.y}px`;

  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "trail-step__dot";
  dot.setAttribute("aria-label", `Ir para: ${step.title}`);
  dot.addEventListener("click", onSelect);

  card.element.style.top = `${cardTop - point.y}px`;

  item.append(dot, createPeriod(step), card.element);
  return item;
}

function createPeriod(step: TrailStep): HTMLParagraphElement {
  const period = document.createElement("p");
  period.className = "trail-step__date";
  period.append(createTime(step.startDate));

  const end = formatPeriodEnd(step.startDate, step.endDate);
  if (end !== null) {
    period.append(" — ", step.endDate ? createTime(step.endDate) : end);
  }

  return period;
}

function createTime(date: Date): HTMLTimeElement {
  const time = document.createElement("time");
  time.dateTime = toYearMonth(date);
  time.textContent = formatMonthYear(date);
  return time;
}
