import type { RequestCtor } from "./request-ctor.js";

/**
 * Request constructor that may declare a stable symbol key for bundler-safe dispatch.
 */
export type RequestCtorWithOptionalMediatorKey = RequestCtor & {
  readonly mediatorKey?: symbol;
};
