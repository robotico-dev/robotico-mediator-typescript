import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    globals: false,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: ["src/**/*.ts"],
      exclude: [
        "src/**/*.test.ts",
        "src/**/*.fixture.ts",
        "**/index.ts",
        "**/i-request.ts",
        "**/i-request-handler.ts",
        "**/i-pipeline-behavior.ts",
        "**/i-validator.ts",
        "**/validator-resolver.ts",
        "**/request-ctor.ts",
        "**/request-ctor-with-optional-mediator-key.ts",
        "**/mediator-registry-key.ts",
        "**/mediator-version.ts",
      ],
      thresholds: { branches: 95, functions: 95, lines: 95, statements: 95 },
    },
  },
});
