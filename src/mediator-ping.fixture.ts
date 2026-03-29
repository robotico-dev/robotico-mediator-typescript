import type { IRequest } from "./i-request.js";

/** Test fixture: one request type per file. */
export class MediatorPing implements IRequest<string> {
  readonly _roboticoResponse?: string;
  constructor(readonly message: string) {}
}
