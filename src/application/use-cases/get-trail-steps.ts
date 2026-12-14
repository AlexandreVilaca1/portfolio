import type { TrailStep } from "../../domain/entities/trail-step";
import type { TrailStepRepository } from "../../domain/ports/trail-step-repository";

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
