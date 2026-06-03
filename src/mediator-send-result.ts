import type { Result } from "@robotico/result-typescript";
import { tryAsync } from "@robotico/result-typescript";
import type { IRequest } from "./i-request.js";
import type { Mediator } from "./mediator.js";

/**
 * Runs {@link Mediator.send} and maps thrown errors (e.g. handler not found) to `Result`.
 */
export async function sendWithResult<
  TRequest extends IRequest<TResponse>,
  TResponse,
>(mediator: Mediator, request: TRequest): Promise<Result<TResponse>> {
  return tryAsync(() => mediator.send(request));
}
