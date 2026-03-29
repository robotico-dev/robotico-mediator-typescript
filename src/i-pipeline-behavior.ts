export interface IPipelineBehavior {
  handle<TRequest, TResponse>(
    request: TRequest,
    next: () => Promise<TResponse>
  ): Promise<TResponse>;
}
