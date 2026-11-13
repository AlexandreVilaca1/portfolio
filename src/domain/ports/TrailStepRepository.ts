import type { TrailStep } from "../entities/TrailStep";

export interface TrailStepRepository {
  getAll(): Promise<TrailStep[]>;
}
