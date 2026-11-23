// PostToolUse-Hook für Edit/Write (Claude Code, Modernisierung Phase 4), läuft im Hintergrund (asyncRewake):
// - .ts unter src/ und tests/: ESLint mit Typinformation für die geänderte Datei (5–15 s, daher nicht blockierend). Fehler wecken
//   Claude mit der Meldung (Exit 2); ohne Fehler bleibt es still. Mehrere Änderungen kurz hintereinander: nur der letzte Lauf zählt.
// - .sh: Unix-Zeilenenden (.claude/rules/deploy-betrieb.md) und `bash -n`.
// Einen Formatter gibt es bewusst nicht (Tests suchen genaue Textstücke im Quelltext, docs/entwicklung/tests-und-pruefungen.md).
// Nur Node-Bordmittel, lauffähig ab Node 22.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const DEBOUNCE_MS = 1500;
const LOCK_WAIT_MS = 120_000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function withLock(dir, fn) {
  const lock = path.join(dir, "lock");
  const start = Date.now();
  for (;;) {
    try {
      mkdirSync(lock);
      break;
    } catch {
      // Ein anderer Lauf hält die Sperre; eine verwaiste Sperre (älter als 5 Minuten) wird übernommen.
      try {
        if (Date.now() - statSync(lock).mtimeMs > 300_000) rmSync(lock, { recursive: true, force: true });
      } catch {
        // schon weg
      }
      if (Date.now() - start > LOCK_WAIT_MS) return;
      await sleep(500);
    }
  }
  try {
    await fn();
  } finally {
    rmSync(lock, { recursive: true, force: true });
  }
}

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(2);
}

async function main() {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const file = input?.tool_input?.file_path;
  const projectDir = process.env.CLAUDE_PROJECT_DIR || input?.cwd || process.cwd();
  if (typeof file !== "string" || !existsSync(file)) return;
  const rel = path.relative(projectDir, file).split(path.sep).join("/");
  if (!rel || rel.startsWith("..")) return;

  if (rel.endsWith(".sh")) {
    const text = readFileSync(file, "utf8");
    if (text.includes("\r\n")) fail(`${rel}: Windows-Zeilenenden (CRLF) – Skripte brauchen Unix-Zeilenenden (.claude/rules/deploy-betrieb.md).`);
    const syntax = spawnSync("bash", ["-n", file], { encoding: "utf8" });
    if (syntax.status) fail(`${rel}: Syntaxfehler laut bash -n:\n${syntax.stderr.trim()}`);
    return;
  }

  if (!/^(src|tests)\/.+\.ts$/.test(rel)) return;
  const eslint = path.join(projectDir, "node_modules", "eslint", "bin", "eslint.js");
  if (!existsSync(eslint)) return;

  // Entprellen: jede Änderung hinterlegt ihren Zeitstempel; lintet nur, wer danach noch der neueste ist.
  const dir = path.join(os.tmpdir(), `wod-engine-lint-${typeof process.getuid === "function" ? process.getuid() : "u"}`);
  mkdirSync(dir, { recursive: true });
  const marker = path.join(dir, `${createHash("sha256").update(file).digest("hex").slice(0, 16)}.txt`);
  const stamp = `${Date.now()}-${process.pid}`;
  writeFileSync(marker, stamp);
  await sleep(DEBOUNCE_MS);
  if (readFileSync(marker, "utf8") !== stamp) return;

  let result = null;
  await withLock(dir, async () => {
    if (readFileSync(marker, "utf8") !== stamp) return;
    // ESLint 10 bringt nur noch stylish/json mit; json wird hier zu einer Zeile je Fund.
    result = spawnSync(process.execPath, [eslint, "--no-warn-ignored", "--format", "json", file], { cwd: projectDir, encoding: "utf8", timeout: 150_000 });
  });
  if (!result || result.status !== 1) return; // 0 = sauber, 2/null = ESLint selbst gescheitert (meldet die CI)
  let lines = [];
  try {
    for (const entry of JSON.parse(result.stdout)) {
      for (const m of entry.messages ?? []) lines.push(`${rel}:${m.line ?? 0}:${m.column ?? 0}: ${m.message}${m.ruleId ? ` [${m.ruleId}]` : ""}`);
    }
  } catch {
    lines = [result.stdout.trim()];
  }
  fail(`ESLint meldet Fehler (npm run lint):\n${lines.slice(0, 20).join("\n")}`);
}

await main();
