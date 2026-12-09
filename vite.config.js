import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "src/main/resources/static/built",
    emptyOutDir: true,
    rollupOptions: {
      input: "src/main/resources/static/js/main.jsx",
      output: {
        entryFileNames: "cards.js",
        assetFileNames: "[name][extname]"
      }
    }
  }
});