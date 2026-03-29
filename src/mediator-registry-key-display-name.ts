import type { MediatorRegistryKey } from "./mediator-registry-key.js";

export function mediatorRegistryKeyDisplayName(key: MediatorRegistryKey): string {
  if (typeof key === "symbol") {
    return key.description ?? String(key);
  }
  return key.name || "Unknown";
}
