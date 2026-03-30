# Mediator invariants

1. **Dispatch** — `Mediator.send` resolves exactly one handler per registered request type; duplicate registration throws `MediatorDuplicateRegistrationError`.
2. **Missing handler** — Unregistered requests fail with `MediatorHandlerNotFoundError` (or `Result` error when using `sendWithResult`).
3. **Pipeline** — `IPipelineBehavior` runs in registration order around the handler; behaviors may short-circuit or enrich the request.
4. **Validation behavior** — `ValidationPipelineBehavior` runs `IValidator` instances and maps failures to `Result` errors without throwing for validation failures.
