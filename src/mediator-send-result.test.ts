import { describe, expect, it } from "vitest";
import { isError, isSuccess } from "@robotico/result-typescript";
import type { IRequest } from "./i-request.js";
import type { IRequestHandler } from "./i-request-handler.js";
import { Mediator } from "./mediator.js";
import { sendWithResult } from "./mediator-send-result.js";

describe("sendWithResult", () => {
  it("returns Ok when handler succeeds", async () => {
    class Q implements IRequest<number> {}
    const handler: IRequestHandler<Q, number> = {
      handle: () => Promise.resolve(7),
    };
    const m = new Mediator();
    m.register(Q, handler);
    const r = await sendWithResult(m, new Q());
    expect(isSuccess(r)).toBe(true);
    if (isSuccess(r)) expect(r.value).toBe(7);
  });

  it("returns Err when no handler", async () => {
    class Orphan implements IRequest<void> {}
    const m = new Mediator();
    const r = await sendWithResult(m, new Orphan());
    expect(isError(r)).toBe(true);
  });
});
