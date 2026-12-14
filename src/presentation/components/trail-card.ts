import type { RepositoryLink, TrailStep } from "../../domain/entities/trail-step";
import { formatCategory } from "../formatters/format-category";
import { prefersReducedMotion } from "../motion";

const MORPH_DURATION = 350;
const MORPH_EASING = "cubic-bezier(0.2, 0.8, 0.2, 1)";

export class TrailCard {
  readonly element: HTMLElement;
  private readonly toggle: HTMLButtonElement;
  private readonly details: HTMLElement;
  private open = false;

  constructor(step: TrailStep, onToggle: () => void) {
    this.element = document.createElement("article");
    this.element.className = "trail-card glass";

    this.toggle = document.createElement("button");
    this.toggle.type = "button";
    this.toggle.className = "trail-card__toggle";
    this.toggle.textContent = step.title;
    this.toggle.addEventListener("click", onToggle);

    const heading = document.createElement("h3");
    heading.className = "trail-card__heading";
    heading.append(this.toggle);

    this.details = createDetails(step);
    this.details.id = `trail-card-${step.id}`;
    this.toggle.setAttribute("aria-controls", this.details.id);

    this.element.append(heading, this.details);
    this.applyState();
  }

  setOpen(open: boolean, animate = true): void {
    if (open === this.open) {
      return;
    }
    const before = this.element.getBoundingClientRect();
    this.element.getAnimations().forEach((animation) => animation.cancel());

    this.open = open;
    this.applyState();

    if (animate && !prefersReducedMotion()) {
      this.morphFrom(before);
    }
  }

  measureOpenHeight(): number {
    const wasOpen = this.open;
    this.open = true;
    this.applyState();
    const height = this.element.offsetHeight;
    this.open = wasOpen;
    this.applyState();
    return height;
  }

  private applyState(): void {
    this.element.classList.toggle("trail-card--open", this.open);
    this.details.hidden = !this.open;
    this.toggle.setAttribute("aria-expanded", String(this.open));
  }

  private morphFrom(before: DOMRect): void {
    const after = this.element.getBoundingClientRect();
    this.element.animate(
      [
        { width: `${before.width}px`, height: `${before.height}px` },
        { width: `${after.width}px`, height: `${after.height}px` },
      ],
      { duration: MORPH_DURATION, easing: MORPH_EASING },
    );
  }
}

function createDetails(step: TrailStep): HTMLElement {
  const details = document.createElement("div");
  details.className = "trail-card__details";

  const category = document.createElement("p");
  category.className = "trail-card__category";
  category.textContent = formatCategory(step.category);

  const summary = document.createElement("p");
  summary.className = "trail-card__summary";
  summary.textContent = step.summary;

  details.append(category, summary);

  if (step.technologies.length > 0) {
    details.append(createTechnologyList(step.technologies));
  }

  if (step.repositoryLinks.length > 0) {
    details.append(createRepositoryLinks(step.repositoryLinks, step.title));
  }

  return details;
}

function createTechnologyList(technologies: readonly string[]): HTMLUListElement {
  const list = document.createElement("ul");
  list.className = "trail-card__technologies";
  list.setAttribute("aria-label", "Tecnologias");
  list.append(
    ...technologies.map((technology) => {
      const item = document.createElement("li");
      item.textContent = technology;
      return item;
    }),
  );
  return list;
}

function createRepositoryLinks(
  repositoryLinks: readonly RepositoryLink[],
  title: string,
): HTMLParagraphElement {
  const container = document.createElement("p");
  container.className = "trail-card__links";
  container.append(
    ...repositoryLinks.map((repositoryLink) =>
      createRepositoryLink(repositoryLink, title),
    ),
  );
  return container;
}

function createRepositoryLink(
  repositoryLink: RepositoryLink,
  title: string,
): HTMLAnchorElement {
  const link = document.createElement("a");
  link.className = "trail-card__link";
  link.href = repositoryLink.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = `${repositoryLink.label} no GitHub →`;
  link.setAttribute(
    "aria-label",
    `Ver ${repositoryLink.label.toLowerCase()} de ${title} no GitHub`,
  );
  return link;
}
