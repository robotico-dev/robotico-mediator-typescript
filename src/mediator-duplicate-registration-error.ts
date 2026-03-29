const CODE = "ROBOTICO_MEDIATOR_DUPLICATE_REGISTRATION" as const;

/**
 * Thrown when {@link Mediator.register} is called for a request key that is already registered.
 */
export class MediatorDuplicateRegistrationError extends Error {
  override readonly name = "MediatorDuplicateRegistrationError";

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
