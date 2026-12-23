import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

function studioPageRoutes(server) {
  server.middlewares.use((request, response, next) => {
    const route = request.url.match(/^\/(digital|events)\/?(?=\?|$)/);
    if (route) {
      request.url = request.url.replace(route[0], `/${route[1]}/index.html`);
      response.setHeader("Cache-Control", "no-cache");
    }
    next();
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "studio-page-routes",
      configureServer: studioPageRoutes,
      configurePreviewServer: studioPageRoutes,
    },
  ],
  server: { allowedHosts: ["terminal.local"] },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        digital: fileURLToPath(new URL("./digital/index.html", import.meta.url)),
        events: fileURLToPath(new URL("./events/index.html", import.meta.url)),
      },
    },
  },
});
