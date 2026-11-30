import { existsSync, readFileSync } from "node:fs";
import { parse } from "dotenv";

export function readEnvironment(path: string): Record<string, string> {
  const file = new URL("../" + path, import.meta.url);
  return existsSync(file) ? parse(readFileSync(file)) : {};
}

export function appEnvironment(app: "server" | "web"): NodeJS.ProcessEnv {
  return { ...readEnvironment("apps/" + app + "/.env.local"), ...process.env };
}
