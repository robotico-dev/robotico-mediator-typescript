import type { RequestCtor } from "./request-ctor.js";

/** Key for handler lookup: request class or an explicit {@link defineMediatorRequestKey} symbol. */
export type MediatorRegistryKey = RequestCtor | symbol;
