// Stop-Hook (Claude Code): übergibt am Ende eines Zugs offene Punkte EINMAL an das Modell, statt sie nur dem Nutzer zu zeigen.
// Er blockiert höchstens einmal je Zug (`stop_hook_active` verhindert Schleifen). Er meldet:
// - Quelltext wurde geändert, aber keine Testdatei (Ordner: `stop` in config.json).
// - Es fehlen Übersetzungen, wenn `stop.translationCheck` einen Befehl nennt, zum Beispiel ["npx", "--no-install", "tsx", "scripts/i18nTodo.mts"].
//   Der Befehl gibt je fehlendem Text eine Zeile aus; Zeilen mit # zählen nicht. Er läuft ohne guard.mjs.
// Nicht committete Dateien allein lösen nichts aus. Ändert nichts, liest keine Secrets. Nur Node-Bordmittel.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./konfiguration.mjs";

function run(cmd, args, cwd, timeout) {
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8", timeout, shell: false });
  return r.status === 0 ? (r.stdout ?? "") : null;
}

/** Wertet die Ausgabe von `git status --porcelain` aus (rein, für Tests). */
export function summarizeStatus(porcelain, { sourceDirs, ignoreDirs, testDirs } = config.stop) {
  const files = porcelain.split("\n").filter(Boolean).map((l) => l.slice(3).replace(/^"|"$/g, ""));
  const inside = (f, dirs) => dirs.some((d) => f.startsWith(d));
  return {
    srcChanged: files.some((f) => inside(f, sourceDirs) && !inside(f, ignoreDirs)),
    testsChanged: files.some((f) => inside(f, testDirs)),
  };
}

/** Baut den Grund für das Modell; null, wenn nichts zu tun ist (rein, für Tests). */
export function buildReason(summary, missingTranslations) {
  const notes = [];
  if (summary.srcChanged && !summary.testsChanged) notes.push("Quelltext geändert, aber keine Testdatei: Prüfe, ob ein Test fehlt.");
  if (missingTranslations > 0) notes.push(`${missingTranslations} Anzeigetext(e) ohne Übersetzung: Trage sie nach.`);
  if (!notes.length) return null;
  return `Prüfhinweis des Stop-Hooks: ${notes.join(" ")} Erledige das selbst, bevor du abschließt. Ist nichts zu tun, beende den Zug.`;
}

function main() {
  let input = {};
  try {
    input = JSON.parse(readFileSync(0, "utf8"));
  } catch {
    return; // ohne lesbare Eingabe fehlt der Schleifenschutz: nie blockieren
  }
  if (input.stop_hook_active) return;
  const dir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const status = run("git", ["status", "--porcelain"], dir, 10_000);
  if (status === null) return;
  const summary = summarizeStatus(status);
  if (!summary.srcChanged) return;
  const check = config.stop.translationCheck;
  const todo = Array.isArray(check) && check.length ? run(check[0], check.slice(1), dir, 90_000) : null;
  const missing = todo === null ? 0 : todo.split("\n").filter((l) => l && !l.startsWith("#")).length;
  const reason = buildReason(summary, missing);
  if (reason) process.stdout.write(JSON.stringify({ decision: "block", reason }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
