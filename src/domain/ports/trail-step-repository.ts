import type { TrailStep } from "../entities/trail-step";

export interface TrailStepRepository {
  getAll(): Promise<TrailStep[]>;
}
