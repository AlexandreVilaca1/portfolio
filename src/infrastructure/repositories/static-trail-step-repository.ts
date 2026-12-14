import { createTrailStep, type TrailStep } from "../../domain/entities/trail-step";
import { InvalidTrailStepError } from "../../domain/errors/invalid-trail-step-error";
import type { TrailStepRepository } from "../../domain/ports/trail-step-repository";
import type { RawTrailStep, YearMonth } from "../data/raw-trail-step";
import { trailSteps } from "../data/trail-steps";

export class StaticTrailStepRepository implements TrailStepRepository {
  private readonly rawSteps: readonly RawTrailStep[];

  constructor(rawSteps: readonly RawTrailStep[] = trailSteps) {
    this.rawSteps = rawSteps;
  }

  async getAll(): Promise<TrailStep[]> {
    return this.rawSteps.map(toTrailStep);
  }
}

function toTrailStep(raw: RawTrailStep): TrailStep {
  return createTrailStep({
    id: raw.id,
    title: raw.title,
    category: raw.category,
    startDate: parseYearMonth(raw.start, raw.id),
    endDate: raw.end === undefined ? undefined : parseYearMonth(raw.end, raw.id),
    summary: raw.summary,
    technologies: raw.technologies,
    repositoryLinks: raw.repositoryLinks ?? [],
  });
}

function parseYearMonth(value: YearMonth, stepId: string): Date {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) {
    throw new InvalidTrailStepError(
      `Step "${stepId}": "${value}" must use the YYYY-MM format.`,
    );
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) {
    throw new InvalidTrailStepError(
      `Step "${stepId}": "${value}" has an invalid month.`,
    );
  }

  return new Date(Date.UTC(year, month - 1, 1));
}
