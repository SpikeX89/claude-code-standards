import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/server.js";

describe("Server", () => {
  const app = createApp();
  let base = "";
  beforeAll(async () => {
    await new Promise<void>((resolve) => app.listen(0, "127.0.0.1", resolve));
    base = `http://127.0.0.1:${(app.address() as AddressInfo).port}`;
  });
  afterAll(() => {
    app.close();
  });

  it("meldet sich unter /health gesund", async () => {
    const res = await fetch(`${base}/health`);
    expect([res.status, await res.text()]).toEqual([200, "ok"]);
  });

  it("antwortet auf unbekannte Pfade mit 404", async () => {
    expect((await fetch(`${base}/gibt-es-nicht`)).status).toBe(404);
  });
});
