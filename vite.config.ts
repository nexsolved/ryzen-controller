import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  publicDir: "public",
  define: {
    "process.env.REACT_APP_VERSION": JSON.stringify("2.7.0"),
    "process.env.REACT_APP_SERVER_ENDPOINT": JSON.stringify("https://api.ryzencontroller.com"),
  },
  build: {
    outDir: "build",
    emptyOutDir: true,
    sourcemap: false,
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
      },
    },
  },
});
