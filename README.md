# @robotico/mediator-typescript


[![Woodpecker CI](https://dvalin.robotico.dev/api/badges/robotico/robotico-mediator-typescript/status.svg)](https://dvalin.robotico.dev/robotico/robotico-mediator-typescript)

[![robotico-downloads](https://img.shields.io/badge/registry-download.robotico.dev-0ea5e9?logo=npm)](https://download.robotico.dev/npm/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/) [![ESM](https://img.shields.io/badge/module-ESM-FFCA28)](https://nodejs.org/api/esm.html) [![Vitest](https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/) [![ESLint](https://img.shields.io/badge/lint-ESLint-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)

CQRS-style dispatch: register handlers by **request class** or **stable symbol key**, `send`, and ordered **pipeline behaviors** (middleware). Aligned with Robotico.Mediator (C#).

## Install

```bash
# Consumer: scope @robotico/* to robotico-downloads (see typescript/.npmrc.robotico-downloads.example)
npm install @robotico/mediator-typescript @robotico/result-typescript --registry https://download.robotico.dev/npm/
```

`@robotico/result-typescript` is required for `ValidationPipelineBehavior` / `IValidator` (peer dependency).

Publish uses the same `publishConfig` (robotico-downloads npm) as other `@robotico/*-typescript` libraries (see foundation packages).

## Usage

Register with the **constructor** of the request (plain object literals are not supported).

### Bundler-safe dispatch

After minification, constructor identity can be unreliable. Use `defineMediatorRequestKey` and `static mediatorKey`, or set `mediatorRegistryKey` on each request instance:

```ts
import {
  Mediator,
  defineMediatorRequestKey,
  type IRequest,
  type IRequestHandler,
} from "@robotico/mediator-typescript";

const GetUserKey = defineMediatorRequestKey("GetUser");

class GetUser implements IRequest<{ name: string }> {
  static readonly mediatorKey = GetUserKey;
  constructor(readonly id: string) {}
}

class GetUserHandler implements IRequestHandler<GetUser, { name: string }> {
  handle() {
    return { name: "Ada" };
  }
}

const mediator = new Mediator();
mediator.register(GetUser, new GetUserHandler());
```

### Validation pipeline (`ResultVoid` commands)

Install peer **`@robotico/result-typescript`**. Use `ValidationPipelineBehavior` with a `ValidatorResolver` so invalid commands short-circuit with a validation `ResultVoid` before the handler runs (same idea as C# `ValidationPipelineBehavior`).

```ts
import { success, validationErrorVoid } from "@robotico/result-typescript";
import {
  Mediator,
  ValidationPipelineBehavior,
  defineMediatorRequestKey,
  type IRequest,
  type IRequestHandler,
  type IValidator,
} from "@robotico/mediator-typescript";

const CmdKey = defineMediatorRequestKey("CreateUser");
class CreateUser implements IRequest<import("@robotico/result-typescript").ResultVoid> {
  static readonly mediatorKey = CmdKey;
  constructor(readonly email: string) {}
}

const validator: IValidator<CreateUser> = {
  validate: (c) =>
    c.email.includes("@")
      ? success()
      : validationErrorVoid({ email: ["invalid"] }),
};

const mediator = new Mediator([
  new ValidationPipelineBehavior((req) =>
    req instanceof CreateUser ? validator : undefined
  ),
]);
```

Errors expose stable `code` values (e.g. `ROBOTICO_MEDIATOR_HANDLER_NOT_FOUND`) for monitoring.

## API documentation

Run `npm run docs` to generate TypeDoc under `docs/api/`.

## License

MIT
