import { isSuccess } from "@robotico/result-typescript";

import type { IPipelineBehavior } from "./i-pipeline-behavior.js";
import type { ValidatorResolver } from "./validator-resolver.js";

/**
 * Runs validation before the handler when a validator is returned for the request.
 * On failure, returns the validation `ResultVoid` as `TResponse`
 * without invoking `next` — use with command handlers whose response type is `ResultVoid`
 * (same model as `ValidationPipelineBehavior` in Robotico.Mediator for C#).
 */
export class ValidationPipelineBehavior implements IPipelineBehavior {
  constructor(private readonly resolveValidator: ValidatorResolver) {}

  async handle<TRequest, TResponse>(
    request: TRequest,
    next: () => Promise<TResponse>
  ): Promise<TResponse> {
    const validator = this.resolveValidator(request);
    if (validator === undefined) {
      return next();
    }
    const result = validator.validate(request as unknown);
    if (isSuccess(result)) {
      return next();
    }
    return result as unknown as TResponse;
  }
}
