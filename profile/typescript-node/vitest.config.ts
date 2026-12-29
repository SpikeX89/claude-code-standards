import { defineConfig } from "vitest/config";

// Tests mit Datenbank (tests/db/) teilen sich eine Test-Datenbank. Darum laufen ihre Dateien nacheinander, alle übrigen parallel.
export default defineConfig({
  test: {
    projects: [
      { test: { name: "einheit", include: ["tests/**/*.test.ts"], exclude: ["tests/db/**"], testTimeout: 30_000 } },
      { test: { name: "datenbank", include: ["tests/db/**/*.test.ts"], fileParallelism: false, testTimeout: 30_000 } },
    ],
  },
});
