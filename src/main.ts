import { GetTrailSteps } from "./application/use-cases/get-trail-steps";
import { StaticTrailStepRepository } from "./infrastructure/repositories/static-trail-step-repository";
import { TrailView } from "./presentation/components/trail-view";

async function main(): Promise<void> {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear().toString();
  }

  const trailContainer = document.getElementById("trail");
  if (!trailContainer) {
    throw new Error('Missing element with id "trail".');
  }

  const repository = new StaticTrailStepRepository();
  const getTrailSteps = new GetTrailSteps(repository);
  const trailView = new TrailView(trailContainer);

  trailView.render(await getTrailSteps.execute());
}

main().catch(console.error);
