# <Projektname>

<Ein Satz: Was ist das Projekt und für wen?>

Aufbau und Regeln: `CLAUDE.md` (maßgeblich) und `docs/README.md`.

## Schnellstart

```bash
npm ci
npx tsc --noEmit
npm run lint
npx vitest run
node --test .claude/tests/einrichtung.test.mjs
git config core.hooksPath .githooks
```
