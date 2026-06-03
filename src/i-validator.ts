import type { ResultVoid } from "@robotico/result-typescript";

/**
 * Validates a request instance; returns void success or a validation error result.
 * Aligns with `Robotico.Mediator.IValidator` / `Robotico.Validation.IValidator` (C#).
 */
export interface IValidator<T> {
  validate(instance: T): ResultVoid;
}
