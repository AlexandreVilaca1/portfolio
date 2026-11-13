import { InvalidTrailStepError } from "../errors/InvalidTrailStepError";

export type TrailStepCategory =
  | "education"
  | "experience"
  | "academic-project"
  | "personal-project";

export interface TrailStep {
  readonly id: string;
  readonly title: string;
  readonly category: TrailStepCategory;
  readonly startDate: Date;
  readonly endDate?: Date;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly repositoryUrl?: string;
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

  if (props.repositoryUrl !== undefined && !isHttpUrl(props.repositoryUrl)) {
    throw new InvalidTrailStepError(
      `Step "${id}": repositoryUrl must be a valid http(s) URL.`,
    );
  }

  return Object.freeze({
    ...props,
    id,
    title,
    summary,
    technologies: Object.freeze([...props.technologies]),
  });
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
