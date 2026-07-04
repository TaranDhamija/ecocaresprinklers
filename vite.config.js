import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about.html"),
        services: resolve(__dirname, "services.html"),
        installation: resolve(__dirname, "services/installation.html"),
        maintenance: resolve(__dirname, "services/maintenance.html"),
        winterization: resolve(__dirname, "services/winterization.html"),
        backflow: resolve(__dirname, "services/backflow.html"),
        lighting: resolve(__dirname, "services/lighting.html"),
        thankyou: resolve(__dirname, "thank-you.html"),
      },
    },
  },
});
