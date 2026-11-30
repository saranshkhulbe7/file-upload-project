import type { Database } from "@file-upload/db/client";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { router } from "./router";

export function createApp(webOrigin: string, database: Database) {
  const app = new Hono();

  app.use("*", cors({
    origin: (origin) => origin === webOrigin ? origin : undefined,
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  }));
  app.get("/health", (c) => c.json({ status: "ok" }));
  app.all("/trpc/*", (c) => fetchRequestHandler({
    endpoint: "/trpc",
    req: c.req.raw,
    router,
    createContext: () => ({ database }),
  }));

  return app;
}
