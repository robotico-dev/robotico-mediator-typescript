/**
 * @robotico/mediator-typescript — CQRS-style dispatch and pipeline behaviors.
 *
 * @packageDocumentation
 */

export type { IRequest } from "./i-request.js";
export type { IRequestHandler } from "./i-request-handler.js";
export type { IPipelineBehavior } from "./i-pipeline-behavior.js";
export type { IValidator } from "./i-validator.js";
export type { ValidatorResolver } from "./validator-resolver.js";
export { ValidationPipelineBehavior } from "./validation-pipeline-behavior.js";
export type { MediatorRegistryKey } from "./mediator-registry-key.js";
export type { RequestCtor } from "./request-ctor.js";
export type { RequestCtorWithOptionalMediatorKey } from "./request-ctor-with-optional-mediator-key.js";
export { defineMediatorRequestKey } from "./define-mediator-request-key.js";
export { MediatorDuplicateRegistrationError } from "./mediator-duplicate-registration-error.js";
export { MediatorHandlerNotFoundError } from "./mediator-handler-not-found-error.js";
export { Mediator } from "./mediator.js";
export { sendWithResult } from "./mediator-send-result.js";
export { MEDIATOR_VERSION } from "./mediator-version.js";
