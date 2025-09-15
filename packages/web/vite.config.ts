import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: true,
    port: Number(process.env.WEB_PORT || 5173)
  },
  plugins: [react()],
  css: {
    devSourcemap: true
  },
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString())
  }
});