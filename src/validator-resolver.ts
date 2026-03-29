import type { IValidator } from "./i-validator.js";

/**
 * Resolves an {@link IValidator} for a request, if any. When absent, the pipeline continues.
 */
export type ValidatorResolver = (
  request: unknown
) => IValidator<unknown> | undefined;
