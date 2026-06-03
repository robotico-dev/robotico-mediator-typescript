# Changelog

## [Unreleased]

## [1.0.1] - 2026-03-29

### Added

- `sendWithResult(mediator, request)` returning `Promise<Result<T>>`.
- Peer `@robotico/result-typescript` ^1.0.1.

## [1.0.0]

- `Mediator`, `IRequest`, `IRequestHandler`, `IPipelineBehavior`, `MediatorHandlerNotFoundError`.
- `RequestCtorWithOptionalMediatorKey`; `MediatorDuplicateRegistrationError` on duplicate `register`; `unregister()`.
- API contract tests; property tests; CI matrix; `verify`; coverage gates; ADR/CONTRIBUTING; Dependabot; SECURITY/CONTRIBUTING.
- Tests, CI, coverage. One-type-per-file in `src/`.

## [0.1.0]

- Scaffold.
