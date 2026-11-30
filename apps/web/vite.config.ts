import tailwind from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type UserConfig } from "vite";
import { appEnvironment } from "../../tooling/environment.ts";

export default defineConfig((): UserConfig => {
  const origin = appEnvironment("web")["VITE_API_ORIGIN"] || "http://localhost:4000";
  let apiUrl: URL;
  try {
    apiUrl = new URL(origin);
  } catch {
    throw new Error("Invalid VITE_API_ORIGIN");
  }
  if (origin !== apiUrl.origin || !["http:", "https:"].includes(apiUrl.protocol)) {
    throw new Error("Invalid VITE_API_ORIGIN");
  }

  return {
    envDir: false,
    envPrefix: [],
    define: { "import.meta.env.VITE_API_ORIGIN": JSON.stringify(origin) },
    plugins: [react(), tailwind()],
    server: { host: "localhost", port: 5173, strictPort: true },
  };
});
