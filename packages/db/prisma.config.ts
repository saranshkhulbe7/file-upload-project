import { defineConfig } from "prisma/config";
import { appEnvironment, readEnvironment } from "../../tooling/environment";
import { resolveDatabasePath } from "./src/sqlite";

const app = appEnvironment("server");
const operator = readEnvironment("operator/.env");
const url = process.env["OPERATOR_DATABASE_URL"]?.trim()
  || operator["OPERATOR_DATABASE_URL"]?.trim()
  || app["DATABASE_URL"];

export default defineConfig({
  schema: "./src/prisma/schema.prisma",
  migrations: { path: "./src/prisma/migrations" },
  // Prisma's schema engine expects a native path after the file: prefix.
  datasource: { url: "file:" + resolveDatabasePath(url) },
});
