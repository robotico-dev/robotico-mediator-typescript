const CODE = "ROBOTICO_MEDIATOR_HANDLER_NOT_FOUND" as const;

/**
 * Thrown when {@link Mediator.send} has no registered handler for the request key.
 */
export class MediatorHandlerNotFoundError extends Error {
  override readonly name = "MediatorHandlerNotFoundError";

  /** Stable machine-readable code for logging and monitoring. */
  readonly code = CODE;

  constructor(
    message: string,
    readonly requestTypeName: string,
    options?: ErrorOptions
  ) {
    super(message, options);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
