import type { IRequest } from "./i-request.js";
import type { MediatorRegistryKey } from "./mediator-registry-key.js";
import type { RequestCtorWithOptionalMediatorKey } from "./request-ctor-with-optional-mediator-key.js";

export function resolveMediatorRegistryKeyForSend(
  request: IRequest
): MediatorRegistryKey {
  if (request.mediatorRegistryKey !== undefined) {
    return request.mediatorRegistryKey;
  }
  const Ctor = request.constructor as RequestCtorWithOptionalMediatorKey;
  return Ctor.mediatorKey ?? Ctor;
}
