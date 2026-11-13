import type { TrailStepCategory } from "../../domain/entities/TrailStep";

export type YearMonth = `${number}-${number}`;

export interface RawTrailStep {
  id: string;
  title: string;
  category: TrailStepCategory;
  start: YearMonth;
  end?: YearMonth;
  summary: string;
  technologies: string[];
  repositoryUrl?: string;
}
