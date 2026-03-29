import { describe, expect, it } from "vitest";
import { mediatorRegistryKeyDisplayName } from "./mediator-registry-key-display-name.js";

describe("mediatorRegistryKeyDisplayName", () => {
  it("uses symbol description when present", () => {
    expect(mediatorRegistryKeyDisplayName(Symbol("route-a"))).toBe("route-a");
  });

  it("uses String(symbol) when description is undefined", () => {
    const s = Symbol();
    expect(mediatorRegistryKeyDisplayName(s)).toBe(String(s));
  });

  it("uses constructor name for class keys", () => {
    class NamedRequest {}
    expect(mediatorRegistryKeyDisplayName(NamedRequest)).toBe("NamedRequest");
  });

  it('uses "Unknown" for anonymous class keys', () => {
    expect(mediatorRegistryKeyDisplayName(class {})).toBe("Unknown");
  });
});
