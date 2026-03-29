import type { IPipelineBehavior } from "./i-pipeline-behavior.js";
import type { IRequest } from "./i-request.js";
import type { IRequestHandler } from "./i-request-handler.js";
import { MediatorDuplicateRegistrationError } from "./mediator-duplicate-registration-error.js";
import { mediatorRegistryKeyDisplayName } from "./mediator-registry-key-display-name.js";
import type { MediatorRegistryKey } from "./mediator-registry-key.js";
import { MediatorHandlerNotFoundError } from "./mediator-handler-not-found-error.js";
import { resolveMediatorRegistryKeyForRegister } from "./resolve-mediator-registry-key-for-register.js";
import { resolveMediatorRegistryKeyForSend } from "./resolve-mediator-registry-key-for-send.js";
import type { RequestCtor } from "./request-ctor.js";

/**
 * CQRS-style mediator: register handlers by request class or explicit key, run pipeline behaviors, then dispatch.
 */
export class Mediator {
  private readonly registry = new Map<
    MediatorRegistryKey,
    (req: unknown) => Promise<unknown>
  >();

  constructor(private readonly behaviors: readonly IPipelineBehavior[] = []) {}

  /**
   * Registers a handler for the request key (class constructor and optional `static mediatorKey`,
   * or use {@link defineMediatorRequestKey} on class and instance).
   */
  register<TRequest extends IRequest<TResponse>, TResponse>(
    RequestCtor: RequestCtor & (new (...args: never[]) => TRequest),
    handler: IRequestHandler<TRequest, TResponse>
  ): void {
    const key = resolveMediatorRegistryKeyForRegister(RequestCtor);
    if (this.registry.has(key)) {
      const name = mediatorRegistryKeyDisplayName(key);
      throw new MediatorDuplicateRegistrationError(
        `Handler already registered for request key: ${name}`,
        name
      );
    }
    this.registry.set(key, (req) =>
      Promise.resolve(handler.handle(req as TRequest))
    );
  }

  unregister<TRequest extends IRequest<unknown>>(
    RequestCtor: RequestCtor & (new (...args: never[]) => TRequest)
  ): void {
    this.registry.delete(resolveMediatorRegistryKeyForRegister(RequestCtor));
  }

  /**
   * Removes a handler registered under an explicit symbol key.
   */
  unregisterKey(key: symbol): void {
    this.registry.delete(key);
  }

  async send<TRequest extends IRequest<TResponse>, TResponse>(
    request: TRequest
  ): Promise<TResponse> {
    const key = resolveMediatorRegistryKeyForSend(request);
    const invoke = this.registry.get(key);
    if (invoke === undefined) {
      const name = mediatorRegistryKeyDisplayName(key);
      throw new MediatorHandlerNotFoundError(
        `No handler registered for request key: ${name}`,
        name
      );
    }
    const dispatchCore = (): Promise<TResponse> =>
      invoke(request) as Promise<TResponse>;
    const chain = (index: number): (() => Promise<TResponse>) => {
      if (index >= this.behaviors.length) {
        return dispatchCore;
      }
      const behavior = this.behaviors[index]!;
      return () =>
        behavior.handle(request, () => chain(index + 1)());
    };
    return chain(0)();
  }
}
