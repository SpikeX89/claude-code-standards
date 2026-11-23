// PreToolUse-Hook für Claude Code (Modernisierung, Phase 4): Schutz vor Secret-Zugriff und vor zerstörenden oder ausliefernden
// Befehlen. Ergänzt die Regeln in .claude/settings.json: Permission-Regeln vergleichen nur den Befehlstext, dieser Hook zerlegt den
// Befehl (Ketten, Pipes, $(…), bash -c, Heredocs an eine Shell) und erkennt auch Umwege wie `git -C ../x push` oder `sudo rm -r`.
//
// Ergebnis an Claude Code (JSON auf stdout, Exit 0):
//   deny   – ein Secret würde angezeigt oder gelesen (CLAUDE.md › Secrets), oder ein Subagent schreibt außerhalb seines Bereichs (`AGENT_WRITE_SCOPES`)
//   ask    – zerstörend oder ausliefernd (Deploy, Force-Push, Geschichte umschreiben): Wolfgang bestätigt im Dialog. Commit, Push und
//            Merge laufen seit 0.4.4.12 ohne Rückfrage. Ebenso, was der Hook nicht prüfen kann:
//            `eval`, Code aus einer Pipe (`… | sh`), `bash <(…)`, ein Befehlsname aus einer Variable, `git -c alias.…`
//   nichts – es gelten nur die Permission-Regeln
// Stürzt der Hook ab, blockiert Claude Code den Aufruf (onFailure: "block" in .claude/settings.json).
// Nur Node-Bordmittel, lauffähig ab Node 22 (Cloud-Sitzungen). Tests: tests/claudeSetup.test.ts.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Maskierung aus CLAUDE.md › Secrets. Steht in derselben Pipe ein `sed` mit MASK bzw. ***, dürfen Umgebungswerte durch. */
export const MASK_HINT = String.raw`| sed -E 's/((PASS|PASSWORD|SECRET|TOKEN|KEY|API)[A-Z_]*=).*/\1***MASKED***/I'`;

// --- Geheimnis-Pfade --------------------------------------------------------------------------------------------------------------

const SECRET_BASENAMES = [
  /^\.env$/,
  /^\.env\.(?!example$|sample$|template$)[^/]+$/,
  /\.(pem|key|p12|pfx|jks|keystore|ppk)$/,
  /^id_(rsa|dsa|ecdsa|ed25519)$/,
  /^(\.npmrc|\.netrc|\.git-credentials|\.pgpass|\.credentials\.json|google-services\.json|googleservice-info\.plist)$/,
  /(password|passwort|passwd|secret|token|credential)[^/]*\.(txt|conf|cfg|ini|json|env|key|ya?ml)$/,
];
const SECRET_PATHS = [
  /(^|\/)\.ssh\//,
  /(^|\/)secrets\//,
  /^\/run\/secrets(\/|$)/,
  /^\/boot\/extras\//,
  /(^|\/)\.aws\//,
  /(^|\/)\.config\/gh\//,
  /(^|\/)\.kube\//,
  /(^|\/)\.docker\/config\.json$/,
  /^\/proc\/[^/]+\/environ$/,
];

/** Ist der Pfad (absolut, relativ oder mit ~) eine Datei mit Geheimnissen? */
export function isSecretPath(raw) {
  if (typeof raw !== "string" || !raw) return false;
  const p = raw.replace(/\\/g, "/").replace(/^['"@]|['"]$/g, "").toLowerCase();
  if (SECRET_PATHS.some((re) => re.test(p))) return true;
  const base = p.split("/").filter(Boolean).pop() ?? "";
  return SECRET_BASENAMES.some((re) => re.test(base));
}

// --- Shell zerlegen ---------------------------------------------------------------------------------------------------------------

const SHELLS = new Set(["bash", "sh", "zsh", "dash", "ksh"]);
const INTERPRETERS = new Set(["python", "python3", "node", "ruby", "perl", "php", "deno", "bun", "tsx"]);

/**
 * Zerlegt einen Shell-Befehl in einfache Befehle (Segmente) mit der Nummer ihrer Pipe. Kennt Anführungszeichen, Backslash, `&&`,
 * `||`, `;`, `|`, `&`, Zeilenumbrüche, `$(…)`, Backticks und Heredocs. Inhalte von `$(…)`/Backticks werden als eigene Befehle
 * geprüft; der Text eines Heredocs hängt am Befehl seiner Zeile (geprüft wird er nur bei Shells und Interpretern).
 * Keine vollständige Shell – im Zweifel lieber ein Treffer zu viel.
 */
export function splitCommands(src, counter = { pipe: 0 }) {
  const segments = [];
  let current = "";
  let quote = null;
  let pipe = counter.pipe++;
  const pendingHeredocs = [];
  const flush = () => {
    if (current.trim()) segments.push({ text: current.trim(), heredocs: [], pipe });
    current = "";
  };
  const nested = (inner) => segments.push(...splitCommands(inner, counter));
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quote === "'") {
      current += c;
      if (c === "'") quote = null;
      continue;
    }
    if (c === "\\" && i + 1 < src.length) {
      current += c + src[i + 1];
      i++;
      continue;
    }
    if (c === "$" && src[i + 1] === "(") {
      const end = matchParen(src, i + 1);
      nested(src.slice(i + 2, end));
      current += src.slice(i, end + 1);
      i = end;
      continue;
    }
    if (c === "`") {
      const end = src.indexOf("`", i + 1);
      const stop = end === -1 ? src.length : end;
      nested(src.slice(i + 1, stop));
      current += src.slice(i, stop + 1);
      i = stop;
      continue;
    }
    if (quote === '"') {
      if (c === '"') quote = null;
      current += c;
      continue;
    }
    if (c === "'" || c === '"') {
      quote = c;
      current += c;
      continue;
    }
    if (c === "<" && src[i + 1] === "<" && src[i + 2] !== "<") {
      const m = /^<<-?\s*(['"]?)([A-Za-z_][A-Za-z0-9_]*)\1/.exec(src.slice(i));
      if (m) {
        pendingHeredocs.push(m[2]);
        current += m[0];
        i += m[0].length - 1;
        continue;
      }
    }
    if (c === "\n") {
      const owner = current.trim();
      flush();
      for (const word of pendingHeredocs) {
        // Heredoc-Text: ab der nächsten Zeile bis zur Zeile mit dem Endwort.
        const lines = src.slice(i + 1).split("\n");
        const endIdx = lines.findIndex((l) => l.trim() === word);
        const body = (endIdx === -1 ? lines : lines.slice(0, endIdx)).join("\n");
        const last = segments[segments.length - 1];
        if (last && last.text === owner) last.heredocs.push(body);
        i += endIdx === -1 ? src.length : lines.slice(0, endIdx + 1).join("\n").length + 1;
      }
      pendingHeredocs.length = 0;
      pipe = counter.pipe++;
      continue;
    }
    if (c === ";" || c === "&" || c === "|") {
      flush();
      const double = src[i + 1] === c;
      if (double || (c === "|" && src[i + 1] === "&")) i++;
      if (c !== "|" || double) pipe = counter.pipe++;
      continue;
    }
    current += c;
  }
  flush();
  return segments;
}

function matchParen(src, open) {
  let depth = 0;
  let quote = null;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\" && quote === '"') i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"') quote = c;
    else if (c === "(") depth++;
    else if (c === ")") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return src.length;
}

/** Wörter eines einfachen Befehls, Anführungszeichen entfernt. */
export function tokenize(segment) {
  const tokens = [];
  let cur = "";
  let quote = null;
  let has = false;
  for (let i = 0; i < segment.length; i++) {
    const c = segment[i];
    if (quote) {
      if (c === quote) quote = null;
      else if (c === "\\" && quote === '"' && i + 1 < segment.length) cur += segment[++i];
      else cur += c;
      continue;
    }
    if (c === "'" || c === '"') {
      quote = c;
      has = true;
      continue;
    }
    if (c === "\\" && i + 1 < segment.length) {
      cur += segment[++i];
      has = true;
      continue;
    }
    if (/\s/.test(c)) {
      if (has) tokens.push(cur);
      cur = "";
      has = false;
      continue;
    }
    cur += c;
    has = true;
  }
  if (has) tokens.push(cur);
  return tokens;
}

const ASSIGNMENT = /^[A-Za-z_][A-Za-z0-9_]*=/;
const PLAIN_WRAPPERS = new Set(["nohup", "nice", "time", "command", "builtin", "exec", "stdbuf", "ionice", "noglob"]);
/** Optionen mit eigenem Wert, je Vorsatz. */
const WRAPPER_VALUE_OPTS = {
  sudo: new Set(["-u", "-g", "-C", "-D", "-h", "-p", "-r", "-t", "-U", "--user", "--group", "--chdir"]),
  doas: new Set(["-u", "-C"]),
  timeout: new Set(["-s", "-k", "--signal", "--kill-after"]),
  env: new Set(["-u", "--unset", "-C", "--chdir", "-S", "--split-string"]),
  xargs: new Set(["-I", "-L", "-n", "-P", "-d", "-E", "-s", "-a"]),
};

/** Entfernt Vorsätze wie `VAR=1`, `sudo -u x`, `timeout 30`, `env X=1`, `xargs`. `env` ohne Befehl gibt alle Variablen aus. */
export function stripWrappers(tokens) {
  let i = 0;
  const skipOptions = (valueOpts) => {
    while (i < tokens.length && tokens[i].startsWith("-")) {
      if (valueOpts?.has(tokens[i])) i++;
      i++;
    }
  };
  while (i < tokens.length) {
    const t = tokens[i];
    if (ASSIGNMENT.test(t)) {
      i++;
      continue;
    }
    if (PLAIN_WRAPPERS.has(t)) {
      i++;
      skipOptions();
      continue;
    }
    if (t === "sudo" || t === "doas" || t === "xargs") {
      i++;
      skipOptions(WRAPPER_VALUE_OPTS[t]);
      continue;
    }
    if (t === "timeout") {
      i++;
      skipOptions(WRAPPER_VALUE_OPTS.timeout);
      i++;
      continue;
    }
    if (t === "env") {
      i++;
      while (i < tokens.length && (tokens[i].startsWith("-") || ASSIGNMENT.test(tokens[i]))) {
        if (WRAPPER_VALUE_OPTS.env.has(tokens[i])) i++;
        i++;
      }
      if (i >= tokens.length) return { tokens: ["env"], envDump: true };
      continue;
    }
    break;
  }
  return { tokens: tokens.slice(i), envDump: false };
}

// --- Prüfungen --------------------------------------------------------------------------------------------------------------------

const READERS = new Set([
  "cat", "less", "more", "head", "tail", "bat", "batcat", "nl", "tac", "strings", "xxd", "od", "hexdump", "base64", "base32",
  "cut", "sort", "uniq", "diff", "cmp", "vim", "vi", "nano", "view", "emacs", "cp", "mv", "scp", "rsync", "tar", "zip", "gzip",
  "openssl", "ssh-keygen", "source", ".", "jq", "yq", "tee", "dd", "iconv", "split", "paste", "column", "fold", "rev",
]);
/** Befehle, deren erstes freies Argument ein Muster/Skript ist, keine Datei. */
const PATTERN_FIRST = new Set(["grep", "egrep", "fgrep", "rg", "ag", "sed", "awk", "gawk", "mawk", "perl"]);

const SECRET_NAME = /(PASS|SECRET|TOKEN|KEY|API|CREDENTIAL|AUTH)/i;
const SECRET_VAR = /\$\{?[A-Za-z_]*(PASS|SECRET|TOKEN|KEY|API|CREDENTIAL|AUTH)[A-Za-z0-9_]*\}?/i;

const READ_ONLY_DOCKER = new Set(["ps", "images", "logs", "version", "info", "stats", "top", "port", "history", "events", "diff", "search", "inspect"]);
const NPM_CHANGING = new Set([
  "install", "i", "add", "isntall", "update", "up", "upgrade", "uninstall", "remove", "rm", "un", "unlink", "link", "publish",
  "unpublish", "deprecate", "dist-tag", "owner", "access", "token", "adduser", "login", "logout", "dedupe", "prune", "shrinkwrap",
]);
const GIT_HISTORY = new Set(["rebase", "filter-branch", "filter-repo", "replace"]);
const DEPLOY_SCRIPT = /(^|\/)(deploy\/[^/]+\.sh|deploy-(kanal|stable|beta)\.sh|stable-nach-beta\.sh|wod-db-daily-backup\.sh)$|^\/boot\/extras\/wod\//;
const SQL_WRITE = /\b(drop\s+(table|database|schema|role|user|owned|index|view|sequence|type|extension|function)|truncate\b|delete\s+from\b|alter\s+table\s+\S+\s+drop\b|update\s+\S+\s+set\b)/i;

/** Freie Argumente (keine Optionen); bei Musterbefehlen ohne das erste (Muster bzw. Skript). */
function freeArgs(tokens, patternFirst) {
  const out = [];
  let patternSeen = !patternFirst;
  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === "--") continue;
    if (t.startsWith("-") && t.length > 1) {
      if (patternFirst && ["-e", "--regexp", "-f", "--file"].includes(t)) {
        patternSeen = true;
        if (t === "-e" || t === "--regexp") i++;
      }
      continue;
    }
    if (!patternSeen) {
      patternSeen = true;
      continue;
    }
    out.push(t);
  }
  return out;
}

function redirectTargets(tokens) {
  const out = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === "<" || t === "0<") out.push(tokens[i + 1] ?? "");
    else if (/^0?<[^<(]/.test(t)) out.push(t.replace(/^0?</, ""));
  }
  return out;
}

/** Quoted Strings in Code (python -c, node -e, Heredoc an einen Interpreter), die Geheimnis-Pfade sind. */
function codeMentionsSecret(code) {
  for (const m of code.matchAll(/(['"`])([^'"`\n]{1,300})\1/g)) if (isSecretPath(m[2])) return true;
  return false;
}

/** Docker: Unterbefehl (auch `container …`/`image …`) und der Rest. */
function dockerParts(tokens) {
  let i = 1;
  while (i < tokens.length && tokens[i].startsWith("-")) {
    if (["-H", "--host", "-c", "--context", "--config", "-l", "--log-level"].includes(tokens[i])) i++;
    i++;
  }
  let sub = tokens[i] ?? "";
  let j = i + 1;
  if ((sub === "container" || sub === "image") && tokens[j]) {
    sub = tokens[j];
    j++;
  }
  return { sub, rest: tokens.slice(j) };
}

function dockerExecInner(rest) {
  let i = 0;
  while (i < rest.length && rest[i].startsWith("-")) {
    if (/^(-u|--user|-e|--env|-w|--workdir|--env-file)$/.test(rest[i])) i++;
    i++;
  }
  return rest.slice(i + 1);
}

function dockerFormat(rest) {
  for (let i = 0; i < rest.length; i++) {
    const t = rest[i];
    if (t === "-f" || t === "--format") return rest[i + 1] ?? "";
    if (t.startsWith("--format=")) return t.slice(9);
  }
  return null;
}

/** Git: globale Optionen (-C, -c, --git-dir …) überspringen; Unterbefehl, Rest, die Werte von `-c` und das Verzeichnis aus `-C` liefern. */
function gitParts(tokens) {
  let i = 1;
  const configs = [];
  let dir = null;
  while (i < tokens.length && tokens[i].startsWith("-")) {
    if (tokens[i] === "-c") configs.push(tokens[i + 1] ?? "");
    if (tokens[i] === "-C") dir = tokens[i + 1] ?? null;
    if (tokens[i] === "-C" || tokens[i] === "-c") i++;
    i++;
  }
  return { sub: tokens[i] ?? "", rest: tokens.slice(i + 1), configs, dir };
}

/** Refspecs eines `git push` (freie Argumente nach dem Ziel), z. B. `main`, `HEAD:main`, `+main`, `:main`. */
function pushRefspecs(rest) {
  const withValue = new Set(["--repo", "-o", "--push-option", "--receive-pack", "--exec"]);
  const free = [];
  for (let i = 0; i < rest.length; i++) {
    if (withValue.has(rest[i])) i++;
    else if (!rest[i].startsWith("-")) free.push(rest[i]);
  }
  return free.slice(1);
}

/** Aktueller Branch im Verzeichnis (auch ohne ersten Commit); null bei losgelöstem HEAD oder außerhalb eines Repositorys. */
function currentBranch(dir) {
  const r = spawnSync("git", ["symbolic-ref", "--short", "-q", "HEAD"], { cwd: dir, encoding: "utf8", timeout: 3000 });
  return r.status === 0 ? r.stdout.trim() : null;
}

/** Zielt ein Refspec auf main? Auch Muster mit `*` (z. B. `refs/heads/*:refs/heads/*`) können main treffen. */
const TARGETS_MAIN = (spec) => {
  const dest = spec.replace(/^\+/, "").split(":").pop() ?? "";
  return /^(refs\/heads\/)?main$/.test(dest) || dest.includes("*");
};

/** Git-Einstellungen, die einen Alias oder ein Programm festlegen – was dann läuft, sieht der Wächter nicht. */
const GIT_EXEC_CONFIG = /^(alias\.|core\.(sshcommand|pager|editor|hookspath|fsmonitor|askpass|gitproxy)|credential\.|includeif\.|include\.|filter\.|diff\.[^.]+\.textconv|uploadpack\.)/i;

/** Liest diese Shell bzw. dieser Interpreter seinen Code aus der Standardeingabe (statt aus -c/-e oder einer Datei)? */
function readsCodeFromStdin(cmd, args) {
  const free = args.filter((a) => !a.startsWith("-"));
  if (SHELLS.has(cmd)) return !args.includes("-c") && (args.includes("-s") || free.length === 0);
  if (INTERPRETERS.has(cmd)) {
    if (args.some((a) => ["-c", "-e", "--eval", "-p", "--print", "-m", "-r", "--require", "--test", "--version", "-v", "-V", "-h", "--help"].includes(a))) return false;
    return free.length === 0;
  }
  return false;
}

/**
 * Prüft einen einfachen Befehl. Liefert Funde {level: "deny"|"ask", reason}.
 * ctx.masked: in derselben Pipe steht eine Maskierung; ctx.heredocs: Heredoc-Texte dieses Befehls.
 */
export function checkTokens(rawTokens, ctx, depth = 0) {
  const found = [];
  if (depth > 4 || !rawTokens.length) return found;
  const { tokens, envDump } = stripWrappers(rawTokens);
  const secretDisplay = (what) => {
    if (!ctx.masked) found.push({ level: "deny", reason: `${what} kann Secrets zeigen. Nur mit Maskierung in derselben Pipe ausführen: ${MASK_HINT} (CLAUDE.md › Secrets).` });
  };
  if (envDump) {
    secretDisplay("`env` ohne Befehl gibt alle Umgebungsvariablen aus und");
    return found;
  }
  if (!tokens.length) return found;
  const cmd = path.posix.basename(tokens[0]);
  const args = tokens.slice(1);

  // Nicht prüfbar – Wolfgang bestätigt: Befehlsname erst zur Laufzeit, eval, Code aus einer Pipe oder einer Ersetzung.
  if (/[$`]/.test(cmd)) found.push({ level: "ask", reason: "Der Befehlsname steht erst zur Laufzeit fest (Variable oder Ersetzung); der Wächter kann ihn nicht prüfen." });
  if (cmd === "eval") found.push({ level: "ask", reason: "`eval` führt Text als Befehl aus, den der Wächter nicht prüfen kann." });
  if (ctx.piped && !ctx.heredocs.length && readsCodeFromStdin(cmd, args)) {
    found.push({ level: "ask", reason: `\`${cmd}\` führt Code aus einer Pipe aus, den der Wächter nicht prüfen kann.` });
  }
  if ((SHELLS.has(cmd) || cmd === "source" || cmd === ".") && args.some((a) => a.startsWith("<("))) {
    found.push({ level: "ask", reason: `\`${cmd} <(…)\` führt Code aus einer Ersetzung aus, den der Wächter nicht prüfen kann.` });
  }

  // Geheimnis-Dateien lesen oder weitergeben – nie, auch nicht maskiert (eine Passwortdatei hat kein KEY= davor).
  const fileArgs = READERS.has(cmd) ? freeArgs(tokens, false) : PATTERN_FIRST.has(cmd) ? freeArgs(tokens, true) : [];
  if (cmd === "curl") {
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (/^(-d|--data.*|-F|--form.*|-T|--upload-file|--json)$/.test(a) && args[i + 1]) fileArgs.push(args[i + 1].replace(/^[^@]*@/, "@"));
      else if (/^--(data[a-z-]*|form|json|upload-file)=/.test(a)) fileArgs.push(a.replace(/^[^=]*=/, "").replace(/^[^@]*@/, "@"));
    }
  }
  // Auch Namen in einer Ersetzung wie `cat $(echo .env)` (zerlegt in `$(echo` und `.env)`).
  const unwrap = (t) => t.replace(/^(\$\(|`)+|[)`]+$/g, "");
  const secretFile = [...fileArgs, ...redirectTargets(tokens)].find((t) => isSecretPath(t) || isSecretPath(unwrap(t)));
  if (secretFile) found.push({ level: "deny", reason: `Liest eine Geheimnis-Datei (${secretFile}). Secrets nie anzeigen oder weitergeben; prüfen nur mit \`test -s\`, \`stat\` oder \`wc -c\` (CLAUDE.md › Secrets).` });

  if (INTERPRETERS.has(cmd)) {
    const code = [];
    for (let i = 0; i < args.length; i++) if (["-c", "-e", "--eval", "-p", "--print"].includes(args[i]) && args[i + 1]) code.push(args[i + 1]);
    code.push(...ctx.heredocs);
    if (code.some(codeMentionsSecret)) found.push({ level: "deny", reason: "Der Code greift auf eine Geheimnis-Datei zu (CLAUDE.md › Secrets)." });
  }

  // Umgebung und Secrets anzeigen – nur mit Maskierung.
  if (cmd === "printenv" && (!args.length || args.some((a) => SECRET_NAME.test(a)))) secretDisplay("`printenv`");
  if ((cmd === "export" || cmd === "declare" || cmd === "typeset") && (!args.length || args.every((a) => /^-[a-z]*[xp][a-z]*$/.test(a)))) secretDisplay(`\`${cmd}\` ohne Namen`);
  if (cmd === "set" && !args.length) secretDisplay("`set` ohne Argumente");
  if (cmd === "ps" && args.some((a) => !a.startsWith("-") && /^[a-z]*e[a-z]*$/.test(a))) secretDisplay("`ps` mit Umgebung (e)");
  if ((cmd === "echo" || cmd === "printf") && args.some((a) => SECRET_VAR.test(a) && !a.includes("${#"))) secretDisplay("Die Ausgabe einer Secret-Variable");
  if (cmd === "gh" && args[0] === "auth" && (args[1] === "token" || args.includes("--show-token") || args.includes("-t"))) secretDisplay("`gh auth` mit Token");
  if (cmd === "git" && args[0] === "credential") secretDisplay("`git credential`");
  if (cmd === "npm" && args[0] === "config" && args[1] === "get" && args.some((a) => /_auth|token/i.test(a))) secretDisplay("Das npm-Token");

  if (cmd === "docker") {
    const { sub, rest } = dockerParts(tokens);
    if (sub === "inspect") {
      const fmt = dockerFormat(rest);
      if (fmt === null || /\.Env\b|\.Config\b(?!\.)|{{\s*json\s*\.\s*}}/.test(fmt)) secretDisplay("`docker inspect` (Umgebungsvariablen)");
    }
    if (sub === "compose" && rest.includes("config")) secretDisplay("`docker compose config`");
    if (sub === "exec") {
      const inner = dockerExecInner(rest);
      found.push(...checkTokens(inner, { ...ctx, heredocs: [] }, depth + 1));
      if (inner.some((t) => /^psql$|^pg_/.test(path.posix.basename(t))) && SQL_WRITE.test(rest.join(" "))) found.push({ level: "ask", reason: "Ändert oder löscht Daten in der Datenbank." });
    }
    if (sub && !READ_ONLY_DOCKER.has(sub)) found.push({ level: "ask", reason: `\`docker ${sub}\` verändert Container auf dem Host (Betrieb/Deploy).` });
  }

  // Zerstörend, schreibend, pushend, ausliefernd – Wolfgang bestätigt.
  if (cmd === "rm" && args.some((a) => a === "--recursive" || /^-[a-zA-Z]*[rR][a-zA-Z]*$/.test(a))) {
    found.push({ level: "ask", reason: "`rm` rekursiv löscht ganze Verzeichnisse (keine destruktiven Aktionen ohne Freigabe)." });
  }
  if (cmd === "find") {
    if (args.includes("-delete")) found.push({ level: "ask", reason: "`find -delete` löscht Dateien." });
    for (let i = 0; i < args.length; i++) {
      if (["-exec", "-execdir", "-ok", "-okdir"].includes(args[i]) && args[i + 1]) {
        const end = args.findIndex((a, k) => k > i && (a === ";" || a === "+"));
        found.push(...checkTokens(args.slice(i + 1, end === -1 ? undefined : end).filter((a) => a !== "{}"), ctx, depth + 1));
      }
    }
  }
  if (cmd === "git") {
    const parts = gitParts(tokens);
    const { sub, rest, configs } = parts;
    const flag = (...names) => rest.some((a) => names.includes(a));
    if (configs.some((c) => GIT_EXEC_CONFIG.test(c))) found.push({ level: "ask", reason: "`git -c` setzt einen Alias oder ein Programm, das der Wächter nicht prüfen kann." });
    if (sub === "config" && rest.some((a) => GIT_EXEC_CONFIG.test(a)) && !flag("--get", "--get-all", "--get-regexp", "--list", "-l")) {
      found.push({ level: "ask", reason: "`git config` setzt einen Alias oder ein Programm, das spätere Befehle ausführen." });
    }
    if (sub === "push") {
      const force = flag("--force", "-f", "--force-with-lease", "--mirror", "--delete", "-d", "--prune") || rest.some((a) => /^\+|^:|^--force/.test(a));
      // main hat auf GitHub keinen Branch-Schutz (privat, ohne Pro): Überschreiben oder Löschen von main sperrt der Wächter selbst,
      // dazu prüft .githooks/pre-push die echten Commits. Ohne Refspec zählt der aktuelle Branch; lässt er sich nicht bestimmen, gilt main.
      const specs = pushRefspecs(rest);
      const here = parts.dir ? path.resolve(ctx.cwd ?? process.cwd(), parts.dir) : (ctx.cwd ?? process.cwd());
      const onMain = () => (currentBranch(here) ?? "main") === "main";
      const hitsMain = flag("--mirror", "--prune", "--all") || specs.some(TARGETS_MAIN) || (specs.length === 0 && onMain());
      if (force && hitsMain) {
        found.push({ level: "deny", reason: "`main` darf nicht überschrieben oder gelöscht werden (kein Force-Push, kein Löschen, kein --mirror/--prune). Fehler auf main mit einem neuen Commit beheben." });
      } else if (flag("--no-verify") || configs.some((c) => /^core\.hookspath/i.test(c))) {
        found.push({ level: "deny", reason: "Dieser Push umgeht den Push-Schutz für main (.githooks/pre-push)." });
      } else if (force) {
        found.push({ level: "ask", reason: "`git push` mit Überschreiben oder Löschen (force, delete) – nur mit ausdrücklicher Freigabe." });
      }
      // Normaler Push ohne Rückfrage (Freigabe Wolfgang 0.4.4.12); auf main nur per Fast-Forward (.githooks/pre-push).
    }
    // Commit und Merge ohne Rückfrage (Freigabe Wolfgang 0.4.4.12), vorher der Skill verify; --amend schreibt die Geschichte um.
    if (sub === "commit" && flag("--amend")) found.push({ level: "ask", reason: "`git commit --amend` schreibt die Geschichte um." });
    if (GIT_HISTORY.has(sub)) found.push({ level: "ask", reason: `\`git ${sub}\` schreibt die Geschichte um (nur mit ausdrücklicher Freigabe).` });
    if (sub === "reset" && flag("--hard", "--merge", "--keep")) found.push({ level: "ask", reason: "`git reset --hard` verwirft Änderungen." });
    if (sub === "clean" && rest.some((a) => /^-[a-zA-Z]*f/.test(a) || a === "--force")) found.push({ level: "ask", reason: "`git clean -f` löscht nicht versionierte Dateien." });
    if (sub === "checkout" && flag("--", ".", "-f", "--force", "-B")) found.push({ level: "ask", reason: "`git checkout` verwirft Änderungen oder setzt einen Branch zurück." });
    if (sub === "restore" && !flag("--staged", "-S")) found.push({ level: "ask", reason: "`git restore` verwirft Änderungen im Arbeitsstand." });
    if (sub === "branch" && flag("-D", "--delete", "-d", "-M", "--force", "-f")) found.push({ level: "ask", reason: "`git branch` löscht oder überschreibt einen Branch." });
    if (sub === "tag" && flag("-d", "--delete", "-f", "--force")) found.push({ level: "ask", reason: "`git tag` löscht oder überschreibt einen Tag." });
    if (sub === "stash" && (rest[0] === "drop" || rest[0] === "clear")) found.push({ level: "ask", reason: "`git stash drop/clear` löscht gesicherte Änderungen." });
    if ((sub === "update-ref" && flag("-d")) || (sub === "reflog" && (rest[0] === "expire" || rest[0] === "delete")) || (sub === "gc" && rest.some((a) => a.startsWith("--prune")))) {
      found.push({ level: "ask", reason: `\`git ${sub}\` entfernt Verweise oder Objekte endgültig.` });
    }
  }
  if (cmd === "npm" && NPM_CHANGING.has(args[0] ?? "")) found.push({ level: "ask", reason: `\`npm ${args[0]}\` ändert Abhängigkeiten oder veröffentlicht (neue Versionen erst nach 14 Tagen; sonst nur npm ci).` });
  if (cmd === "npm" && args[0] === "audit" && args[1] === "fix") found.push({ level: "ask", reason: "`npm audit fix` ändert Abhängigkeiten." });
  if (cmd === "node" && args.some((a) => /(^|\/)adminCli\.js$/.test(a))) found.push({ level: "ask", reason: "Die Admin-CLI ändert Rechte oder Konten." });
  if (["dropdb", "dropuser"].includes(cmd) || (cmd === "pg_restore" && args.some((a) => a === "-c" || a === "--clean"))) found.push({ level: "ask", reason: `\`${cmd}\` löscht Datenbankinhalte.` });
  if ((cmd === "psql" || cmd === "pg_restore") && SQL_WRITE.test(`${args.join(" ")}\n${ctx.heredocs.join("\n")}`)) found.push({ level: "ask", reason: "Ändert oder löscht Daten in der Datenbank." });
  if (["ssh", "scp", "sftp"].includes(cmd) || (cmd === "rsync" && args.some((a) => /^[^/.~-][^/]*:/.test(a)))) found.push({ level: "ask", reason: `\`${cmd}\` greift auf einen anderen Rechner zu (Deploy/Betrieb).` });
  if (["nc", "ncat", "socat", "telnet"].includes(cmd)) found.push({ level: "ask", reason: `\`${cmd}\` öffnet eine Netzverbindung.` });
  if (cmd === "curl") {
    const sends = args.some((a) => /^(-d|--data.*|-F|--form.*|-T|--upload-file|--json)$/.test(a) || /^-[a-zA-Z]*[dFT]$/.test(a) || /^--(data|form|json|upload-file)/.test(a));
    const x = args.findIndex((a) => a === "-X" || a === "--request");
    const method = x === -1 ? args.find((a) => a.startsWith("--request="))?.slice(10) : args[x + 1];
    if (sends) found.push({ level: "ask", reason: "`curl` sendet Daten an einen fremden Dienst." });
    else if (method && !/^(GET|HEAD|OPTIONS)$/i.test(method)) found.push({ level: "ask", reason: `\`curl -X ${method}\` verändert Daten bei einem fremden Dienst.` });
  }
  if (cmd === "wget" && args.some((a) => /^--(post-data|post-file|method|body-data|body-file)/.test(a))) found.push({ level: "ask", reason: "`wget` sendet Daten an einen fremden Dienst." });
  if (["mkfs", "shred", "wipefs", "fdisk", "parted", "sfdisk"].some((d) => cmd === d || cmd.startsWith(`${d}.`)) || (cmd === "dd" && args.some((a) => a.startsWith("of=")))) {
    found.push({ level: "ask", reason: `\`${cmd}\` überschreibt Datenträger oder Dateien endgültig.` });
  }

  // Ausliefern: Deploy-Skripte direkt oder über eine Shell (bash -n zur Syntaxprüfung bleibt frei).
  const scriptArg = SHELLS.has(cmd) ? args.find((a) => !a.startsWith("-")) : tokens[0];
  if (scriptArg && DEPLOY_SCRIPT.test(scriptArg) && !(SHELLS.has(cmd) && args.includes("-n"))) found.push({ level: "ask", reason: `\`${scriptArg}\` rollt aus oder ändert den Betrieb auf dem Worknode.` });

  // Shell mit Befehlstext (bash -c "…") und Heredocs an eine Shell: Inhalt mitprüfen.
  if (SHELLS.has(cmd)) {
    const c = args.indexOf("-c");
    const bodies = [...(c !== -1 && args[c + 1] ? [args[c + 1]] : []), ...ctx.heredocs];
    for (const body of bodies) found.push(...checkBashInner(body, ctx.masked, depth + 1, ctx.cwd));
  }
  return found;
}

function maskedPipes(segments) {
  const pipes = new Set();
  for (const s of segments) if (/^(\S*\/)?sed\b/.test(s.text) && /mask|\*\*\*/i.test(s.text)) pipes.add(s.pipe);
  return pipes;
}

function checkBashInner(command, outerMasked, depth, cwd) {
  const segments = splitCommands(command);
  const masked = maskedPipes(segments);
  const found = [];
  const pipesSeen = new Set();
  for (const seg of segments) {
    // piped: ein früherer Befehl derselben Pipe schreibt in diesen hinein
    const piped = pipesSeen.has(seg.pipe);
    pipesSeen.add(seg.pipe);
    found.push(...checkTokens(tokenize(seg.text), { masked: outerMasked || masked.has(seg.pipe), heredocs: seg.heredocs, piped, cwd }, depth));
  }
  return found;
}

/** Prüft einen vollständigen Bash-Befehl; cwd ist das Verzeichnis, in dem er läuft (für den aktuellen Git-Branch). */
export function checkBash(command, cwd) {
  return checkBashInner(command, false, 0, cwd);
}

function isInside(file, dir) {
  const rel = path.relative(dir, file);
  return !!rel && !rel.startsWith("..") && !path.isAbsolute(rel);
}

/**
 * Schreibbereiche der Subagents (Datei-Werkzeuge; Bash-Befehle lassen sich so nicht begrenzen, dort gilt die Anweisung im Agent-Prompt).
 * `tmp`: zusätzlich /tmp für Arbeitsdateien außerhalb des Repositorys.
 */
const AGENT_WRITE_SCOPES = {
  "test-writer": { dirs: ["tests"], files: [], tmp: false, label: "unter tests/", hint: "Fehler im Code meldet er, statt sie zu beheben." },
  uebersetzer: { dirs: ["src/i18n/en"], files: [], tmp: true, label: "unter src/i18n/en/ und /tmp", hint: "Fehler im deutschen Text meldet er." },
  "doku-pfleger": { dirs: ["docs"], files: ["CHANGELOG.md"], exts: [".md"], denyFiles: ["docs/versionshistorie.md"], tmp: true, label: "als Markdown unter docs/ (ohne versionshistorie.md) und in CHANGELOG.md", hint: "Code, Tests und Versionsdateien ändert er nicht." },
  "inhalt-schreiber": { dirs: ["src/data/questlines", "docs/inhalte"], files: ["src/data/dungeonContent.ts", "src/data/items.ts", "src/db/itemCatalogRepository.ts"], tmp: true, label: "in dungeonContent.ts, items.ts, src/data/questlines/, itemCatalogRepository.ts (Beschreibungs-Migration) und docs/inhalte/", hint: "Werte, Sicherheitsdateien, Tests und Engine ändert er nicht." },
};

/** Entscheidung für einen PreToolUse-Aufruf; null = keine Entscheidung. */
export function decide(input) {
  const tool = input?.tool_name;
  const ti = input?.tool_input ?? {};
  const projectDir = process.env.CLAUDE_PROJECT_DIR || input?.cwd || process.cwd();
  const found = [];
  if (tool === "Bash") found.push(...checkBash(String(ti.command ?? ""), input?.cwd || projectDir));
  else if (["Read", "Edit", "Write", "NotebookEdit", "Grep", "Glob"].includes(tool)) {
    const target = String(ti.file_path ?? ti.notebook_path ?? ti.path ?? "");
    const pattern = tool === "Glob" ? String(ti.pattern ?? "") : "";
    if (isSecretPath(target) || isSecretPath(pattern)) found.push({ level: "deny", reason: `Geheimnis-Datei: ${target || pattern} ist gesperrt (CLAUDE.md › Secrets).` });
    const agentType = input?.agent_type;
    const scope = typeof agentType === "string" && Object.hasOwn(AGENT_WRITE_SCOPES, agentType) ? AGENT_WRITE_SCOPES[agentType] : undefined;
    if (scope && ["Edit", "Write", "NotebookEdit"].includes(tool)) {
      const abs = path.resolve(input?.cwd || projectDir, target);
      const inRepo = scope.dirs.some((d) => isInside(abs, path.join(projectDir, d))) || scope.files.some((f) => abs === path.join(projectDir, f));
      const extOk = !scope.exts || scope.exts.includes(path.extname(abs));
      const denied = (scope.denyFiles ?? []).some((f) => abs === path.join(projectDir, f));
      // /tmp nur, wenn das Projekt selbst nicht darunter liegt (sonst wäre das ganze Repository beschreibbar)
      const tmpOk = scope.tmp && isInside(abs, "/tmp") && !isInside(projectDir, "/tmp");
      const allowed = (inRepo && extOk && !denied) || tmpOk;
      if (!allowed) found.push({ level: "deny", reason: `Der Subagent ${input.agent_type} schreibt nur ${scope.label} – ${scope.hint}` });
    }
  }
  const deny = found.filter((f) => f.level === "deny");
  const pick = deny.length ? deny : found.filter((f) => f.level === "ask");
  if (!pick.length) return null;
  return { permissionDecision: deny.length ? "deny" : "ask", permissionDecisionReason: [...new Set(pick.map((f) => f.reason))].join(" ") };
}

function main() {
  const decision = decide(JSON.parse(readFileSync(0, "utf8")));
  if (decision) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "PreToolUse", ...decision } }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
