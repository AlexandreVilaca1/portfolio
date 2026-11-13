import type { TrailStep } from "../../domain/entities/TrailStep";
import type { TrailStepRepository } from "../../domain/ports/TrailStepRepository";

export class GetTrailSteps {
  private readonly repository: TrailStepRepository;

  constructor(repository: TrailStepRepository) {
    this.repository = repository;
  }

  async execute(): Promise<TrailStep[]> {
    const steps = await this.repository.getAll();
    return [...steps].sort(byStartDate);
  }
}

function byStartDate(a: TrailStep, b: TrailStep): number {
  return a.startDate.getTime() - b.startDate.getTime();
}
