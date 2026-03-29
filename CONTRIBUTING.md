# Contributing

## One type per file

Each file under `src/` defines at most one `type`, `interface`, `class`, or `enum`. Shared intersections (e.g. `RequestCtorWithOptionalMediatorKey`) live in their own modules.

Barrel `index.ts` and test files are exempt from the single-definition rule for re-exports and fixtures.

See `docs/adr/0001-one-type-per-file.md`.
