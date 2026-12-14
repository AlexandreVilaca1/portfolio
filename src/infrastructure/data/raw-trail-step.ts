import type {
  RepositoryLink,
  TrailStepCategory,
} from "../../domain/entities/trail-step";

export type YearMonth = `${number}-${number}`;

export interface RawTrailStep {
  id: string;
  title: string;
  category: TrailStepCategory;
  start: YearMonth;
  end?: YearMonth;
  summary: string;
  technologies: string[];
  repositoryLinks?: readonly RepositoryLink[];
}
