import type { IRequestHandler } from "./i-request-handler.js";
import type { MediatorPing } from "./mediator-ping.fixture.js";

/** Test fixture: one handler type per file. */
export class MediatorPingHandler implements IRequestHandler<MediatorPing, string> {
  handle(request: MediatorPing): string {
    return `pong:${request.message}`;
  }
}
