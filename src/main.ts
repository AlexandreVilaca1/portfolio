import { GetTrailSteps } from "./application/use-cases/GetTrailSteps";
import { StaticTrailStepRepository } from "./infrastructure/repositories/StaticTrailStepRepository";

async function main(): Promise<void> {
  const repository = new StaticTrailStepRepository();
  const getTrailSteps = new GetTrailSteps(repository);

  const steps = await getTrailSteps.execute();
  console.table(steps);

  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear().toString();
  }
}

main().catch(console.error);
