# Basis-Image fest per Digest. Eine neue Version kommt nur mit einer Änderung hier und in .claude/hooks/config.json ins Projekt.
FROM node:26.13.0-alpine3.24@sha256:8996bb5821d62a8fd9bb27c1cb07462f3fdce6e47d640c6a881ead0b064ce216 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig*.json ./
COPY src ./src
RUN npm run build

FROM node:26.13.0-alpine3.24@sha256:8996bb5821d62a8fd9bb27c1cb07462f3fdce6e47d640c6a881ead0b064ce216 AS runtime
WORKDIR /app
COPY package.json package-lock.json ./
# Der Server startet direkt mit node. npm und corepack fliegen aus dem Image, damit ihre Schwachstellen nicht mitkommen.
RUN npm ci --omit=dev && npm cache clean --force \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
COPY --from=build /app/dist ./dist

# Node richtet den Heap nach der Speichergrenze des Containers aus. 25 % bleiben für Speicher außerhalb des Heaps.
ENV NODE_OPTIONS=--max-old-space-size-percentage=75
EXPOSE 8080
HEALTHCHECK --interval=60s --timeout=5s --start-period=30s --retries=3 \
  CMD wget -q -O /dev/null "http://127.0.0.1:${PORT:-8080}/health" || exit 1

# Secret-Dateien müssen für den Nutzer node lesbar sein. Geht das nicht, startet der Prozess als root, liest die Dateien und gibt die Rechte
# danach selbst ab (Regel in standards/03-sicherheit.md). Dann entfällt diese Zeile.
USER node
ENTRYPOINT ["node"]
CMD ["dist/server.js"]
