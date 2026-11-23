#!/bin/bash
# SessionStart-Hook für Claude-Code-Cloud-Sitzungen (Modernisierung, Phase 4): dieselbe Node-Version wie CI und Docker-Image
# (Node 26.13.0, Prüfsumme fest von nodejs.org) und Abhängigkeiten genau nach package-lock.json, damit Typecheck, Linter und Tests
# sofort laufen. Lokal (ohne CLAUDE_CODE_REMOTE=true) tut er nichts.
# - Node landet im Cache (~/.cache/wod-engine) und kommt über CLAUDE_ENV_FILE vorne in den PATH der Bash-Befehle.
# - npm ci nur, wenn node_modules fehlt oder package-lock.json sich geändert hat (Prüfsumme in node_modules/.wod-lock.sha256);
#   so bleibt der zwischengespeicherte Container-Stand nutzbar.
# - Schlägt etwas fehl (kein Netz, falsche Prüfsumme), läuft die Sitzung mit dem vorhandenen Node weiter; die Meldung steht hier.
# Bei einer neuen Node-Version: NODE_VERSION und beide Prüfsummen aus https://nodejs.org/dist/v<Version>/SHASUMS256.txt ändern
# (zusammen mit Dockerfile und .nvmrc).
set -uo pipefail

[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-$(pwd)}" || exit 0

# Push-Schutz für main (.githooks/pre-push): GitHub schützt main ohne Pro nicht, deshalb prüft jede Cloud-Sitzung ihre Pushes selbst.
if [ -x .githooks/pre-push ] && git config core.hooksPath .githooks 2>/dev/null; then
  SCHUTZ_STATE="Push-Schutz für main aktiv"
else
  SCHUTZ_STATE="Push-Schutz für main NICHT aktiv (.githooks/pre-push fehlt oder git config schlug fehl)"
fi

NODE_VERSION=26.13.0
case "$(uname -m)" in
  x86_64 | amd64) NODE_ARCH=x64; NODE_SHA256=d28a96af6c38596f6d9d97c0ee531c13d238d757742387d1928de822d959e997 ;;
  aarch64 | arm64) NODE_ARCH=arm64; NODE_SHA256=406fe3fbde1c054adff8b297c16fdb5af6659db327c1ac8acd46b56ef1af9a92 ;;
  *) echo "Umgebung: unbekannte Architektur $(uname -m) – Node $(node --version 2>/dev/null || echo fehlt) bleibt."; exit 0 ;;
esac

CACHE="${XDG_CACHE_HOME:-$HOME/.cache}/wod-engine"
NODE_DIR="$CACHE/node-v$NODE_VERSION-linux-$NODE_ARCH"
LOG="$CACHE/session-start.log"
mkdir -p "$CACHE"
: > "$LOG"

if [ "$("$NODE_DIR/bin/node" --version 2>/dev/null)" != "v$NODE_VERSION" ]; then
  TMP=$(mktemp -d "$CACHE/download.XXXXXX")
  ARCHIVE="$TMP/node.tar.xz"
  if curl -fsSL --retry 3 --max-time 120 -o "$ARCHIVE" "https://nodejs.org/dist/v$NODE_VERSION/node-v$NODE_VERSION-linux-$NODE_ARCH.tar.xz" >>"$LOG" 2>&1 \
    && echo "$NODE_SHA256  $ARCHIVE" | sha256sum -c --status - \
    && tar -xJf "$ARCHIVE" -C "$CACHE" >>"$LOG" 2>&1; then
    :
  else
    echo "Node $NODE_VERSION konnte nicht geladen oder geprüft werden (Netz oder Prüfsumme) – siehe $LOG" >>"$LOG"
  fi
  rm -f "$ARCHIVE"
  rmdir "$TMP" 2>/dev/null
fi

if [ "$("$NODE_DIR/bin/node" --version 2>/dev/null)" = "v$NODE_VERSION" ]; then
  export PATH="$NODE_DIR/bin:$PATH"
  [ -n "${CLAUDE_ENV_FILE:-}" ] && echo "export PATH=\"$NODE_DIR/bin:\$PATH\"" >> "$CLAUDE_ENV_FILE"
  NODE_STATE="Node v$NODE_VERSION (wie CI und Docker-Image)"
else
  NODE_STATE="Node $(node --version 2>/dev/null || echo fehlt) – Node $NODE_VERSION nicht verfügbar, Details in $LOG"
fi

LOCK_SUM=$(sha256sum package-lock.json 2>/dev/null | cut -d' ' -f1)
if [ -n "$LOCK_SUM" ] && [ "$(cat node_modules/.wod-lock.sha256 2>/dev/null)" != "$LOCK_SUM" ]; then
  if npm ci --no-audit --no-fund >>"$LOG" 2>&1; then
    echo "$LOCK_SUM" > node_modules/.wod-lock.sha256
    DEPS_STATE="Abhängigkeiten frisch installiert (npm ci)"
  else
    DEPS_STATE="npm ci fehlgeschlagen – Details in $LOG"
  fi
else
  DEPS_STATE="Abhängigkeiten aktuell"
fi

echo "Umgebung: $NODE_STATE; $DEPS_STATE; $SCHUTZ_STATE. Prüfen vor jedem Commit mit dem Skill verify."
exit 0
