// PostToolUse-Hook für Bash (Claude Code, Modernisierung Phase 4): schwärzt Secret-Muster in der Ausgabe, bevor Claude sie sieht.
// Zweite Schicht hinter guard.mjs – falls ein Befehl doch ein Secret ausgibt (Log, Fehlermeldung, Umgebung). Der Befehl selbst ist
// da schon gelaufen; geändert wird nur, was im Gespräch landet. Muster: private Schlüssel, bekannte Token-Formate, Zugangsdaten in
// URLs, Authorization-Köpfe und Zuweisungen wie PASSWORD=… (nicht …_FILE, das sind Pfade).
// Nur Node-Bordmittel, lauffähig ab Node 22. Tests: tests/claudeSetup.test.ts.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const MARK = "***GESCHWÄRZT***";

const RULES = [
  [/-----BEGIN ([A-Z0-9 ]*)PRIVATE KEY-----[\s\S]*?-----END \1PRIVATE KEY-----/g, (_m, kind) => `-----BEGIN ${kind}PRIVATE KEY----- ${MARK} -----END ${kind}PRIVATE KEY-----`],
  [/\bgh[pousr]_[A-Za-z0-9]{36,}\b/g, MARK],
  [/\bgithub_pat_[A-Za-z0-9_]{40,}\b/g, MARK],
  [/\bglpat-[A-Za-z0-9_-]{20,}\b/g, MARK],
  [/\bsk-ant-[A-Za-z0-9_-]{20,}/g, MARK],
  [/\bsk-(proj-)?[A-Za-z0-9_-]{32,}\b/g, MARK],
  [/\b(AKIA|ASIA)[0-9A-Z]{16}\b/g, MARK],
  [/\bxox[abposr]-[A-Za-z0-9-]{10,}/g, MARK],
  [/\bnpm_[A-Za-z0-9]{36}\b/g, MARK],
  [/\bpdl_(live|sdbx|test)_[A-Za-z0-9_]{20,}/g, MARK],
  [/\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g, MARK],
  [/\b(authorization|proxy-authorization)(\s*[:=]\s*)(bearer|basic|token|digest)\s+[^\s"']+/gi, (_m, h, sep, scheme) => `${h}${sep}${scheme} ${MARK}`],
  [/\b([a-z][a-z0-9+.-]*:\/\/[^\s:/@]+:)[^\s@/]+@/gi, (_m, start) => `${start}${MARK}@`],
  [
    /\b([A-Z0-9_]*(?:PASS|PASSWD|PASSWORD|SECRET|TOKEN|API_?KEY|PRIVATE_KEY|ACCESS_KEY|CREDENTIALS?|AUTH)[A-Z0-9_]*)(=|: )(?!\*\*\*)(["']?)([^\s"']{3,})\3/g,
    (m, name, sep, q, value) => (/(_FILE|_PATH|_DIR|_URL_FILE)$/.test(name) || value.startsWith("/") || value.startsWith("$") ? m : `${name}${sep}${q}${MARK}${q}`),
  ],
];

/** Schwärzt Secret-Muster; liefert den Text und die Zahl der Treffer. */
export function redact(text) {
  if (typeof text !== "string" || !text) return { text, count: 0 };
  let count = 0;
  let out = text;
  for (const [re, replacement] of RULES) {
    out = out.replace(re, (...m) => {
      const next = typeof replacement === "function" ? replacement(...m) : replacement;
      if (next !== m[0]) count++;
      return next;
    });
  }
  return { text: out, count };
}

function main() {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const response = input?.tool_response;
  if (!response || typeof response !== "object") return;
  let total = 0;
  const updated = { ...response };
  for (const field of ["stdout", "stderr"]) {
    if (typeof response[field] !== "string") continue;
    const { text, count } = redact(response[field]);
    updated[field] = text;
    total += count;
  }
  if (!total) return;
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PostToolUse",
        updatedToolOutput: updated,
        additionalContext: `Hinweis: ${total} Stelle(n) der Ausgabe wurden als mögliches Secret geschwärzt (${MARK}). Werte nicht erraten oder neu abfragen.`,
      },
    }),
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
