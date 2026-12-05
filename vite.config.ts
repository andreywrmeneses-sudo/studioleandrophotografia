import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig(({ command, mode }) => {
  // Variáveis só de servidor (ADMIN_*, sem prefixo VITE_) para as funções de servidor em desenvolvimento.
  // Na Vercel elas vêm direto do painel de variáveis.
  const env = loadEnv(mode, process.cwd(), "");
  for (const k of Object.keys(env)) {
    if (k.startsWith("ADMIN_") || k.startsWith("VITE_SUPABASE")) {
      if (env[k]) process.env[k] = env[k];
    }
  }
  return {
    css: { transformer: "lightningcss" },
    resolve: {
      alias: { "@": srcDir },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
    server: { host: true, port: 8080 },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
        // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
        server: { entry: "server" },
      }),
      // Nitro auto-detects the target host (e.g. Vercel) at build time when no
      // preset is forced, producing the right output with zero extra config.
      command === "build" && nitro(),
      viteReact(),
    ],
  };
});
