import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const cartoApiKey = process.env.carto_api_key?.trim() ?? "";

export default defineConfig({
  plugins: [cloudflare(), react(), tailwindcss()],
  define: {
    // Inlined only when the Workers/Vite build environment provides carto_api_key.
    // Runtime Worker secrets are served separately by /api/v1/map/basemap-config.
    __CARTO_API_KEY__: JSON.stringify(cartoApiKey),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src/react-app"),
    },
  },
});
