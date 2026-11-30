import { PrismaLibSql } from "@prisma/adapter-libsql";
import { pathToFileURL } from "node:url";
import { PrismaClient } from "./generated/prisma/client";
import { resolveDatabasePath } from "./sqlite";

export function createDatabase(url?: string) {
  return new PrismaClient({
    adapter: new PrismaLibSql({ url: pathToFileURL(resolveDatabasePath(url)).href }),
  });
}

export type Database = ReturnType<typeof createDatabase>;

export async function checkDatabase(database: Database): Promise<void> {
  await database.$queryRaw`SELECT 1`;
}
