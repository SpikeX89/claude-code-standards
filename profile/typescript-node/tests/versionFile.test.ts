import { readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Im Hauptordner liegt eine leere Datei, die wie die Version heißt. So zeigt schon die Dateiliste die Version.
const root = new URL("../", import.meta.url);
const read = (name: string) => readFileSync(new URL(name, root), "utf8");
const { version } = JSON.parse(read("package.json")) as { version: string };

describe("Version", () => {
  it("hat drei Stellen, damit npm sie versteht", () => {
    expect(version).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it("steht als genau eine leere Datei im Hauptordner", () => {
    expect(readdirSync(root).filter((name) => /^\d+(\.\d+){2,}$/.test(name))).toEqual([version]);
    expect(statSync(new URL(version, root)).size).toBe(0);
  });

  it("ist im Lockfile gleich", () => {
    const lock = JSON.parse(read("package-lock.json")) as { version: string; packages: Record<string, { version?: string }> };
    expect([lock.version, lock.packages[""].version]).toEqual([version, version]);
  });

  it("ist der oberste Eintrag im CHANGELOG, sobald es einen Versionseintrag gibt; keine Version steht doppelt", () => {
    const entries = [...read("CHANGELOG.md").matchAll(/^## (\d+\.\d+\.\d+) – \d{2}\.\d{2}\.\d{4}$/gm)].map((m) => m[1]);
    if (entries.length) expect(entries[0]).toBe(version);
    expect(new Set(entries).size).toBe(entries.length);
  });
});
