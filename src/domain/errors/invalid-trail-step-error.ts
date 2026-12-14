export class InvalidTrailStepError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidTrailStepError";
  }
}
