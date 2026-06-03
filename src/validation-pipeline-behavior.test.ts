import { success, validationErrorVoid } from "@robotico/result-typescript";
import { describe, expect, it, vi } from "vitest";

import { defineMediatorRequestKey } from "./define-mediator-request-key.js";
import type { IRequest } from "./i-request.js";
import type { IRequestHandler } from "./i-request-handler.js";
import type { IValidator } from "./i-validator.js";
import { Mediator } from "./mediator.js";
import { ValidationPipelineBehavior } from "./validation-pipeline-behavior.js";

describe("ValidationPipelineBehavior", () => {
  it("short-circuits with validation Result when invalid", async () => {
    const CmdKey = defineMediatorRequestKey("ValidationCmd");
    class MyCmd implements IRequest<import("@robotico/result-typescript").ResultVoid> {
      static readonly mediatorKey = CmdKey;
      constructor(readonly n: number) {}
    }

    const handler = vi.fn((): import("@robotico/result-typescript").ResultVoid =>
      success()
    );
    const validator: IValidator<MyCmd> = {
      validate: (cmd) =>
        cmd.n > 0
          ? success()
          : validationErrorVoid({ n: ["must be positive"] }),
    };

    const m = new Mediator([
      new ValidationPipelineBehavior((req) =>
        req instanceof MyCmd ? validator : undefined
      ),
    ]);
    m.register(MyCmd, {
      handle: handler as IRequestHandler<
        MyCmd,
        import("@robotico/result-typescript").ResultVoid
      >,
    });

    const bad = await m.send(new MyCmd(0));
    expect(handler).not.toHaveBeenCalled();
    expect(bad._tag).toBe("err");

    const good = await m.send(new MyCmd(1));
    expect(handler).toHaveBeenCalledTimes(1);
    expect(good._tag).toBe("ok");
  });

  it("passes through when no validator", async () => {
    class Q implements IRequest<string> {
      constructor(readonly x: string) {}
    }
    const m = new Mediator([new ValidationPipelineBehavior(() => undefined)]);
    m.register(Q, {
      handle: (q: Q): string => q.x,
    });
    await expect(m.send(new Q("hi"))).resolves.toBe("hi");
  });
});
