import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const workspaceRoot = fileURLToPath(new URL("../../../", import.meta.url));
const defaultUrl = "file:./local.sqlite";

export function resolveDatabasePath(value?: string): string {
  const url = value?.trim() || defaultUrl;
  const path = url.slice("file:".length);
  if (!url.startsWith("file:") || !path || path === ":memory:" || /[?#]/.test(url)) {
    throw new Error("Expected a local SQLite file URL");
  }

  if (path.startsWith("//")) {
    const fileUrl = new URL(url);
    if (fileUrl.host) throw new Error("Expected a local SQLite file URL");
    return fileURLToPath(fileUrl);
  }

  return resolve(workspaceRoot, decodeURIComponent(path));
}
