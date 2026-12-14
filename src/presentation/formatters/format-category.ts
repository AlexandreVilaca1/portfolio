import type { TrailStepCategory } from "../../domain/entities/trail-step";

const CATEGORY_LABELS: Record<TrailStepCategory, string> = {
  education: "Formação",
  experience: "Experiência",
  "academic-project": "Projeto académico",
  "personal-project": "Projeto pessoal",
};

export function formatCategory(category: TrailStepCategory): string {
  return CATEGORY_LABELS[category];
}
