import { checkDatabase, createDatabase } from "@file-upload/db/client";
import { appEnvironment } from "./environment";

try {
  const database = createDatabase(appEnvironment("server")["DATABASE_URL"]);
  const started = performance.now();
  try {
    await checkDatabase(database);
  } finally {
    await database.$disconnect();
  }
  console.info("SQLite connection OK (" + Math.round(performance.now() - started) + " ms)");
} catch {
  console.error("SQLite connection failed. Check DATABASE_URL and access to the database file.");
  process.exitCode = 1;
}
