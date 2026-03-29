import { describe, it } from "vitest";
import fc from "fast-check";
import { defineMediatorRequestKey } from "./define-mediator-request-key.js";
import type { IRequest } from "./i-request.js";
import type { IRequestHandler } from "./i-request-handler.js";
import { Mediator } from "./mediator.js";

describe("Mediator properties", () => {
  it("keyed register/send round-trip", async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.record({
          payload: fc.string({ minLength: 0, maxLength: 200 }),
          keySeed: fc.nat(),
        }),
        async ({ payload, keySeed }) => {
          const k = defineMediatorRequestKey(`mediator-prop-${keySeed}`);
          class R implements IRequest<string> {
            static readonly mediatorKey = k;
            constructor(readonly p: string) {}
          }
          class H implements IRequestHandler<R, string> {
            handle(r: R): string {
              return r.p;
            }
          }
          const m = new Mediator();
          m.register(R, new H());
          const out = await m.send(new R(payload));
          return out === payload;
        }
      ),
      { numRuns: 40 }
    );
  });
});
