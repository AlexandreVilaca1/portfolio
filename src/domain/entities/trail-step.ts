import { InvalidTrailStepError } from "../errors/invalid-trail-step-error";

export type TrailStepCategory =
  | "education"
  | "experience"
  | "academic-project"
  | "personal-project";

export interface RepositoryLink {
  readonly label: string;
  readonly url: string;
}

export interface TrailStep {
  readonly id: string;
  readonly title: string;
  readonly category: TrailStepCategory;
  readonly startDate: Date;
  readonly endDate?: Date;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly repositoryLinks: readonly RepositoryLink[];
}

export function createTrailStep(props: TrailStep): TrailStep {
  const id = requireText(props.id, "id");
  const title = requireText(props.title, "title");
  const summary = requireText(props.summary, "summary");

  requireValidDate(props.startDate, "startDate");

  if (props.endDate !== undefined) {
    requireValidDate(props.endDate, "endDate");

    if (props.endDate < props.startDate) {
      throw new InvalidTrailStepError(
        `Step "${id}": endDate cannot be before startDate.`,
      );
    }
  }

  const repositoryLinks = props.repositoryLinks.map((link) =>
    createRepositoryLink(link, id),
  );

  return Object.freeze({
    ...props,
    id,
    title,
    summary,
    technologies: Object.freeze([...props.technologies]),
    repositoryLinks: Object.freeze(repositoryLinks),
  });
}

function createRepositoryLink(link: RepositoryLink, stepId: string): RepositoryLink {
  const label = requireText(link.label, "repositoryLinks.label");

  if (!isHttpUrl(link.url)) {
    throw new InvalidTrailStepError(
      `Step "${stepId}": repository link "${label}" must be a valid http(s) URL.`,
    );
  }

  return Object.freeze({ label, url: link.url });
}

function requireText(value: string, field: string): string {
  const trimmed = value.trim();
  if (trimmed === "") {
    throw new InvalidTrailStepError(`TrailStep "${field}" cannot be empty.`);
  }
  return trimmed;
}

function requireValidDate(value: Date, field: string): void {
  if (Number.isNaN(value.getTime())) {
    throw new InvalidTrailStepError(`TrailStep "${field}" is not a valid date.`);
  }
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}
