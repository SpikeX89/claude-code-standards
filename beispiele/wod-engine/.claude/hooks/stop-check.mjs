// Stop-Hook (Claude Code): übergibt am Ende eines Zugs offene Punkte EINMAL an das Modell (der Manager entscheidet, siehe
// .claude/agents/manager.md), statt sie nur dem Nutzer zu zeigen. Er blockiert höchstens einmal je Zug (`stop_hook_active` verhindert Schleifen).
// Er meldet nur Punkte, die der Manager selbst beheben kann:
// - Es fehlen englische Übersetzungen (npx --no-install tsx scripts/i18nTodo.mts: nichts aus dem Netz laden; ohne installiertes tsx entfällt
//   der Hinweis). Das Skript führt Projektcode aus (importiert src/i18n/*), ohne Werkzeugaufruf und ohne guard.mjs.
// - Quelltext unter src/ wurde geändert, aber keine Testdatei.
// Nicht committete Dateien allein lösen nichts aus (laufende Arbeit; Commit und Push regelt der Manager nach grüner Prüfung).
// Ändert nichts, schreibt nichts, liest keine Secrets. Nur Node-Bordmittel.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

function run(cmd, args, cwd, timeout) {
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8", timeout, shell: false });
  return r.status === 0 ? (r.stdout ?? "") : null;
}

/** Wertet die Ausgabe von `git status --porcelain` aus (rein, für Tests). */
export function summarizeStatus(porcelain) {
  const files = porcelain.split("\n").filter(Boolean).map((l) => l.slice(3).replace(/^"|"$/g, ""));
  const relevant = files.filter((f) => /^(src|tests|docs)\//.test(f) || f === "CHANGELOG.md");
  const srcChanged = relevant.some((f) => f.startsWith("src/") && !f.startsWith("src/i18n/"));
  const testsChanged = relevant.some((f) => f.startsWith("tests/"));
  return { total: relevant.length, srcChanged, testsChanged };
}

/** Baut den Grund für das Modell; null, wenn nichts zu tun ist (rein, für Tests). */
export function buildReason(summary, missingTranslations) {
  const notes = [];
  if (summary.srcChanged && !summary.testsChanged) notes.push("Quelltext geändert, aber keine Testdatei: Prüfe, ob ein Test fehlt (Subagent test-writer).");
  if (missingTranslations > 0) notes.push(`${missingTranslations} Anzeigetext(e) ohne englische Übersetzung: Setze den Subagent uebersetzer ein.`);
  if (!notes.length) return null;
  return `Prüfhinweis des Stop-Hooks (nur für den Manager): ${notes.join(" ")} Erledige das selbst, bevor du abschließt. Melde Wolfgang nur gravierende Probleme (Sicherheit, Datenverlust, nicht behebbare rote Tests, Entscheidungen nur für ihn).`;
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
  const s = summarizeStatus(status);
  if (!s.srcChanged) return;
  const todo = run("npx", ["--no-install", "tsx", "scripts/i18nTodo.mts"], dir, 90_000);
  const missing = todo === null ? 0 : todo.split("\n").filter((l) => l && !l.startsWith("#")).length;
  const reason = buildReason(s, missing);
  if (reason) process.stdout.write(JSON.stringify({ decision: "block", reason }));
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) main();
