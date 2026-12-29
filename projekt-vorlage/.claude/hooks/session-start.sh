#!/bin/bash
# SessionStart-Hook für Claude-Code-Cloud-Sitzungen: schaltet den Push-Schutz ein. Hat das Projekt eine package.json, stellt er dazu die
# feste Node-Version und die Abhängigkeiten aus package-lock.json bereit. Lokal (ohne CLAUDE_CODE_REMOTE=true) tut er nichts.
# - Version und Prüfsummen: `node` in .claude/hooks/config.json (Quelle: https://nodejs.org/dist/v<Version>/SHASUMS256.txt).
# - Node landet im Cache und kommt über CLAUDE_ENV_FILE vorne in den PATH der Bash-Befehle.
# - npm ci läuft nur, wenn node_modules fehlt oder package-lock.json sich geändert hat.
# - Schlägt etwas fehl (kein Netz, falsche Prüfsumme), läuft die Sitzung mit dem vorhandenen Node weiter; die Meldung nennt den Grund.
set -uo pipefail

[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-$(pwd)}" || exit 0

if [ -x .githooks/pre-push ] && git config core.hooksPath .githooks 2>/dev/null; then
  SCHUTZ_STATE="Push-Schutz für main aktiv"
else
  SCHUTZ_STATE="Push-Schutz für main NICHT aktiv (.githooks/pre-push fehlt oder git config schlug fehl)"
fi

if [ ! -f package.json ]; then
  echo "Umgebung: $SCHUTZ_STATE."
  exit 0
fi

case "$(uname -m)" in
  x86_64 | amd64) NODE_ARCH=x64 ;;
  aarch64 | arm64) NODE_ARCH=arm64 ;;
  *) NODE_ARCH=unbekannt ;;
esac
read -r NODE_VERSION NODE_SHA256 < <(node -e '
  const n = JSON.parse(require("fs").readFileSync(".claude/hooks/config.json", "utf8")).node;
  console.log(n.version, n.sha256[process.argv[1]] ?? "");' "$NODE_ARCH" 2>/dev/null)
NODE_VERSION="${NODE_VERSION:-}"
NODE_SHA256="${NODE_SHA256:-}"

CACHE="${XDG_CACHE_HOME:-$HOME/.cache}/claude-code-node"
NODE_DIR="$CACHE/node-v$NODE_VERSION-linux-$NODE_ARCH"
LOG="$CACHE/session-start.log"
mkdir -p "$CACHE"
: > "$LOG"

if [ -n "$NODE_SHA256" ] && [ "$("$NODE_DIR/bin/node" --version 2>/dev/null)" != "v$NODE_VERSION" ]; then
  TMP=$(mktemp -d "$CACHE/download.XXXXXX")
  ARCHIVE="$TMP/node.tar.xz"
  if curl -fsSL --retry 3 --max-time 120 -o "$ARCHIVE" "https://nodejs.org/dist/v$NODE_VERSION/node-v$NODE_VERSION-linux-$NODE_ARCH.tar.xz" >>"$LOG" 2>&1 \
    && echo "$NODE_SHA256  $ARCHIVE" | sha256sum -c --status - \
    && tar -xJf "$ARCHIVE" -C "$CACHE" >>"$LOG" 2>&1; then
    :
  else
    echo "Node $NODE_VERSION konnte nicht geladen oder geprüft werden (Netz oder Prüfsumme)." >>"$LOG"
  fi
  rm -f "$ARCHIVE"
  rmdir "$TMP" 2>/dev/null
fi

if [ -n "$NODE_VERSION" ] && [ "$("$NODE_DIR/bin/node" --version 2>/dev/null)" = "v$NODE_VERSION" ]; then
  export PATH="$NODE_DIR/bin:$PATH"
  [ -n "${CLAUDE_ENV_FILE:-}" ] && echo "export PATH=\"$NODE_DIR/bin:\$PATH\"" >> "$CLAUDE_ENV_FILE"
  NODE_STATE="Node v$NODE_VERSION"
else
  NODE_STATE="Node $(node --version 2>/dev/null || echo fehlt) – feste Version ${NODE_VERSION:-unbekannt} nicht verfügbar, Details in $LOG"
fi

LOCK_SUM=$(sha256sum package-lock.json 2>/dev/null | cut -d' ' -f1)
if [ -z "$LOCK_SUM" ]; then
  DEPS_STATE="keine package-lock.json"
elif [ "$(cat node_modules/.lock.sha256 2>/dev/null)" != "$LOCK_SUM" ]; then
  if npm ci --no-audit --no-fund >>"$LOG" 2>&1; then
    mkdir -p node_modules
    echo "$LOCK_SUM" > node_modules/.lock.sha256
    DEPS_STATE="Abhängigkeiten frisch installiert (npm ci)"
  else
    DEPS_STATE="npm ci fehlgeschlagen – Details in $LOG"
  fi
else
  DEPS_STATE="Abhängigkeiten aktuell"
fi

echo "Umgebung: $NODE_STATE; $DEPS_STATE; $SCHUTZ_STATE. Vor jedem Commit den Skill verify ausführen."
exit 0
