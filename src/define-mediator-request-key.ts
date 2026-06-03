/**
 * Returns a stable symbol for {@link IRequest.mediatorRegistryKey} or a class `static mediatorKey`.
 * Use the same symbol when registering and when sending (bundler-safe dispatch).
 */
export function defineMediatorRequestKey(description: string): symbol {
  return Symbol.for(`@robotico/mediator-typescript:${description}`);
}
