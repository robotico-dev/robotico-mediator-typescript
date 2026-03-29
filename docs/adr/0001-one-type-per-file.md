# ADR 0001: One type per file

## Status

Accepted

## Decision

One exported type-bearing declaration per implementation file. Constructor shapes such as optional `mediatorKey` use `RequestCtorWithOptionalMediatorKey` instead of inline intersections.

## Consequences

Stable import graph; easier codegen and API reviews.
