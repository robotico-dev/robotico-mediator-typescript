import { describe, expect, expectTypeOf, it } from "vitest";
import type { IRequest } from "./i-request.js";
import type { IRequestHandler } from "./i-request-handler.js";
import type { RequestCtorWithOptionalMediatorKey } from "./request-ctor-with-optional-mediator-key.js";
import { MEDIATOR_VERSION } from "./mediator-version.js";
import type { Result } from "@robotico/result-typescript";
import { Mediator } from "./mediator.js";
import { sendWithResult } from "./mediator-send-result.js";
import { ValidationPipelineBehavior } from "./validation-pipeline-behavior.js";
import type { IValidator } from "./i-validator.js";

describe("API types", () => {
  it("Mediator register/send types", () => {
    class Q implements IRequest<number> {
      constructor(readonly x: number) {}
    }
    class H implements IRequestHandler<Q, number> {
      handle(q: Q): number {
        return q.x;
      }
    }
    const m = new Mediator();
    m.register(Q, new H());
    expectTypeOf(m.send(new Q(1))).resolves.toEqualTypeOf<number>();
    expectTypeOf(sendWithResult(m, new Q(1))).resolves.toEqualTypeOf<
      Result<number>
    >();
  });

  it("RequestCtorWithOptionalMediatorKey", () => {
    expectTypeOf({} as RequestCtorWithOptionalMediatorKey).toMatchTypeOf<
      new (...args: never[]) => unknown
    >();
  });

  it("MEDIATOR_VERSION is non-empty semver", () => {
    expect(MEDIATOR_VERSION).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it("exports validation pipeline types", () => {
    expectTypeOf({} as IValidator<string>).toHaveProperty("validate");
    expectTypeOf(
      new ValidationPipelineBehavior(() => undefined)
    ).toMatchTypeOf<{ handle: (...args: never[]) => Promise<unknown> }>();
  });
});
