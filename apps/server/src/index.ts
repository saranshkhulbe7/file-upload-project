import { createDatabase } from "@file-upload/db/client";
import { appEnvironment } from "../../../tooling/environment";
import { createApp } from "./app";
import { serverSettings } from "./config";

try {
  const settings = serverSettings(appEnvironment("server"));
  const database = createDatabase(settings.databaseUrl);
  const server = Bun.serve({
    hostname: settings.host,
    port: settings.port,
    fetch: createApp(settings.webOrigin, database).fetch,
  });
  console.info("API listening on " + server.url.origin);

  async function stop() {
    try {
      await server.stop();
      await database.$disconnect();
    } catch {
      console.error("API shutdown failed");
      process.exitCode = 1;
    }
  }

  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
} catch (error) {
  console.error(error instanceof Error ? error.message : "API startup failed");
  process.exitCode = 1;
}
