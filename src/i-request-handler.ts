import type { IRequest } from "./i-request.js";

export interface IRequestHandler<
  TRequest extends IRequest<TResponse>,
  TResponse,
> {
  handle(request: TRequest): Promise<TResponse> | TResponse;
}
