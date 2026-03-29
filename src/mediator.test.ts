import { describe, expect, it, vi } from "vitest";
import { defineMediatorRequestKey } from "./define-mediator-request-key.js";
import type { IPipelineBehavior } from "./i-pipeline-behavior.js";
import type { IRequest } from "./i-request.js";
import type { IRequestHandler } from "./i-request-handler.js";
import { MediatorDuplicateRegistrationError } from "./mediator-duplicate-registration-error.js";
import { Mediator } from "./mediator.js";
import { MediatorHandlerNotFoundError } from "./mediator-handler-not-found-error.js";
import { MediatorPingHandler } from "./mediator-ping-handler.fixture.js";
import { MediatorPing } from "./mediator-ping.fixture.js";

describe("Mediator", () => {
  it("dispatches to registered handler", async () => {
    const m = new Mediator();
    m.register(MediatorPing, new MediatorPingHandler());
    await expect(m.send(new MediatorPing("hi"))).resolves.toBe("pong:hi");
  });

  it("throws when unregistered", async () => {
    const m = new Mediator();
    let err: unknown;
    try {
      await m.send(new MediatorPing("x"));
    } catch (e) {
      err = e;
    }
    expect(err).toBeInstanceOf(MediatorHandlerNotFoundError);
    expect((err as MediatorHandlerNotFoundError).code).toBe(
      "ROBOTICO_MEDIATOR_HANDLER_NOT_FOUND"
    );
    expect((err as MediatorHandlerNotFoundError).name).toBe(
      "MediatorHandlerNotFoundError"
    );
    expect(String((err as Error).message)).toMatch(/No handler registered/);
    expect(String((err as Error).message)).toMatch(/MediatorPing/);
  });

  it("dispatches via static mediatorKey (bundler-safe)", async () => {
    const k = defineMediatorRequestKey("KeyedPing");
    class KeyedPing implements IRequest<string> {
      static readonly mediatorKey = k;
      constructor(readonly message: string) {}
    }
    class KeyedHandler implements IRequestHandler<KeyedPing, string> {
      handle(req: KeyedPing): string {
        return `keyed:${req.message}`;
      }
    }
    const m = new Mediator();
    m.register(KeyedPing, new KeyedHandler());
    await expect(m.send(new KeyedPing("a"))).resolves.toBe("keyed:a");
  });

  it("instance mediatorRegistryKey selects handler by key", async () => {
    const kA = defineMediatorRequestKey("route-a");
    const kB = defineMediatorRequestKey("route-b");
    class Routed implements IRequest<number> {
      constructor(readonly mediatorRegistryKey: symbol) {}
    }
    class RouteAStub implements IRequest<number> {
      static readonly mediatorKey = kA;
      constructor() {}
    }
    class RouteBStub implements IRequest<number> {
      static readonly mediatorKey = kB;
      constructor() {}
    }
    class HandlerA implements IRequestHandler<RouteAStub, number> {
      handle(): number {
        return 1;
      }
    }
    class HandlerB implements IRequestHandler<RouteBStub, number> {
      handle(): number {
        return 2;
      }
    }
    const m = new Mediator();
    m.register(RouteAStub, new HandlerA());
    m.register(RouteBStub, new HandlerB());
    await expect(m.send(new Routed(kA))).resolves.toBe(1);
    await expect(m.send(new Routed(kB))).resolves.toBe(2);
  });

  it("unregisterKey removes symbol-registered handler", async () => {
    const k = defineMediatorRequestKey("tmp");
    class T implements IRequest<void> {
      static mediatorKey = k;
      constructor() {}
    }
    const m = new Mediator();
    m.register(T, {
      handle() {
        return undefined;
      },
    });
    m.unregisterKey(k);
    await expect(m.send(new T())).rejects.toBeInstanceOf(
      MediatorHandlerNotFoundError
    );
  });

  it("throws on duplicate register", () => {
    const m = new Mediator();
    m.register(MediatorPing, new MediatorPingHandler());
    try {
      m.register(MediatorPing, new MediatorPingHandler());
      expect.fail("expected duplicate registration to throw");
    } catch (e) {
      expect(e).toBeInstanceOf(MediatorDuplicateRegistrationError);
      expect((e as MediatorDuplicateRegistrationError).name).toBe(
        "MediatorDuplicateRegistrationError"
      );
      expect(String((e as Error).message)).toMatch(/Handler already registered/);
      expect(String((e as Error).message)).toMatch(/MediatorPing/);
    }
  });

  it("unregister removes handler", async () => {
    const m = new Mediator();
    m.register(MediatorPing, new MediatorPingHandler());
    m.unregister(MediatorPing);
    await expect(m.send(new MediatorPing("x"))).rejects.toBeInstanceOf(
      MediatorHandlerNotFoundError
    );
  });

  it("runs pipeline behaviors outer-first", async () => {
    const order: string[] = [];
    const behavior: IPipelineBehavior = {
      async handle(req, next) {
        order.push("a-before");
        const r = await next();
        order.push("a-after");
        return r;
      },
    };
    const m = new Mediator([behavior]);
    m.register(MediatorPing, new MediatorPingHandler());
    await m.send(new MediatorPing("z"));
    expect(order).toEqual(["a-before", "a-after"]);
  });

  it("runs multiple behaviors in onion order", async () => {
    const order: string[] = [];
    const outer: IPipelineBehavior = {
      async handle(_req, next) {
        order.push("outer-in");
        const r = await next();
        order.push("outer-out");
        return r;
      },
    };
    const inner: IPipelineBehavior = {
      async handle(_req, next) {
        order.push("inner-in");
        const r = await next();
        order.push("inner-out");
        return r;
      },
    };
    const m = new Mediator([outer, inner]);
    m.register(MediatorPing, new MediatorPingHandler());
    await m.send(new MediatorPing("q"));
    expect(order).toEqual([
      "outer-in",
      "inner-in",
      "inner-out",
      "outer-out",
    ]);
  });

  it("inner behavior error propagates through outer", async () => {
    const outer: IPipelineBehavior = {
      async handle(_req, next) {
        try {
          return await next();
        } catch (e) {
          throw new Error(`wrapped:${(e as Error).message}`, {
            cause: e,
          });
        }
      },
    };
    const inner: IPipelineBehavior = {
      async handle(_req, _next) {
        throw new Error("inner-fail");
      },
    };
    const m = new Mediator([outer, inner]);
    m.register(MediatorPing, new MediatorPingHandler());
    await expect(m.send(new MediatorPing("x"))).rejects.toThrow(
      "wrapped:inner-fail"
    );
  });

  it("behavior can short-circuit", async () => {
    const handle = vi.fn().mockReturnValue("from-handler");
    class TrackingHandler implements IRequestHandler<MediatorPing, string> {
      handle(request: MediatorPing): string {
        return handle(request) as string;
      }
    }
    const behavior: IPipelineBehavior = {
      async handle(_req, _next) {
        return "short";
      },
    };
    const m = new Mediator([behavior]);
    m.register(MediatorPing, new TrackingHandler());
    await expect(m.send(new MediatorPing("z"))).resolves.toBe("short");
    expect(handle).not.toHaveBeenCalled();
  });
});
