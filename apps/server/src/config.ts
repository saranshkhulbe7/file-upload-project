export function serverSettings(env: NodeJS.ProcessEnv) {
  const port = Number(env["VANTAGE_SERVER_PORT"] || 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error("Invalid VANTAGE_SERVER_PORT");
  }

  const webOrigin = env["VANTAGE_WEB_ORIGIN"] || "http://localhost:5173";
  let webUrl: URL;
  try {
    webUrl = new URL(webOrigin);
  } catch {
    throw new Error("Invalid VANTAGE_WEB_ORIGIN");
  }
  if (webOrigin !== webUrl.origin || !["http:", "https:"].includes(webUrl.protocol)) {
    throw new Error("Invalid VANTAGE_WEB_ORIGIN");
  }

  const runMode = env["VANTAGE_RUN_MODE"] || "local";
  return {
    host: env["VANTAGE_SERVER_HOST"] || (runMode === "local" ? "localhost" : "0.0.0.0"),
    port,
    webOrigin,
    databaseUrl: env["DATABASE_URL"],
  };
}
