// Liest die Projektwerte der Hooks aus config.json (Erklärung der Felder: .claude/README.md). Kein eigener Hook.
// Fehlt die Datei oder ist sie kaputt, liefert `error` den Grund. guard.mjs fragt dann vor jedem Aufruf nach, statt still freizugeben.
import { readFileSync } from "node:fs";

const DEFAULTS = {
  guard: { secretPaths: [], deployScripts: [], askCommands: [], agentWriteScopes: {} },
  lint: { files: "^(src|tests)/.+\\.(ts|tsx|js|mjs)$" },
  stop: { sourceDirs: ["src/"], ignoreDirs: [], testDirs: ["tests/"], translationCheck: null },
};

/** Macht aus dem JSON-Text die Einstellungen; ungültige reguläre Ausdrücke gelten als Fehler. */
export function parseConfig(text) {
  const raw = JSON.parse(text);
  const guard = { ...DEFAULTS.guard, ...raw.guard };
  const lint = { ...DEFAULTS.lint, ...raw.lint };
  return {
    guard: {
      secretPaths: guard.secretPaths.map((s) => new RegExp(s)),
      deployScripts: guard.deployScripts.map((s) => new RegExp(s)),
      askCommands: guard.askCommands.map(({ pattern, reason }) => ({ pattern: new RegExp(pattern), reason })),
      agentWriteScopes: guard.agentWriteScopes,
    },
    lint: { files: new RegExp(lint.files) },
    stop: { ...DEFAULTS.stop, ...raw.stop },
  };
}

function load() {
  try {
    return { config: parseConfig(readFileSync(new URL("config.json", import.meta.url), "utf8")), error: null };
  } catch (e) {
    return { config: parseConfig("{}"), error: e instanceof Error ? e.message : String(e) };
  }
}

export const { config, error: configError } = load();
