/**
 * Marker for a request message; `TResponse` is the handler return type (phantom).
 */
export interface IRequest<TResponse = unknown> {
  readonly _roboticoResponse?: TResponse;
  /**
   * When set, dispatch uses this key instead of `constructor` / `static mediatorKey`
   * (safe across minified bundles when paired with {@link defineMediatorRequestKey}).
   */
  readonly mediatorRegistryKey?: symbol;
}
