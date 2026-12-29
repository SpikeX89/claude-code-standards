import { createServer } from "node:http";
import { fileURLToPath } from "node:url";

/** Kleinster Server als Startpunkt: `/health` für die Gesundheitsprüfung, sonst 404. */
export function createApp() {
  return createServer((req, res) => {
    const ok = req.method === "GET" && req.url === "/health";
    res.writeHead(ok ? 200 : 404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(ok ? "ok" : "Nicht gefunden");
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const app = createApp();
  app.listen(Number(process.env.PORT ?? 8080));
  // Im Container ist Node PID 1: Ohne diesen Teil wartet `docker stop` bis zum harten Abbruch.
  process.once("SIGTERM", () => app.close());
}
