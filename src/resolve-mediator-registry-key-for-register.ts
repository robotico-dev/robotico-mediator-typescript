import type { MediatorRegistryKey } from "./mediator-registry-key.js";
import type { RequestCtorWithOptionalMediatorKey } from "./request-ctor-with-optional-mediator-key.js";

export function resolveMediatorRegistryKeyForRegister(
  RequestCtor: RequestCtorWithOptionalMediatorKey
): MediatorRegistryKey {
  return RequestCtor.mediatorKey ?? RequestCtor;
}
