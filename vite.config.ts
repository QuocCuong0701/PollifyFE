import {defineConfig, loadEnv} from 'vite'
import react from '@vitejs/plugin-react'
import * as path from "path";

// https://vite.dev/config/
export default defineConfig(({mode}) => {
  // Load env variables properly depending on current mode (development / production / staging...)
  const env = loadEnv(mode, process.cwd(), '')
  const API_URL = env.VITE_API_URL || "http://127.0.0.1:8080";
  const isDev = mode === "development";
  return {
    plugins: [react()],
    server: {
      port: 8000,
      open: true, // tự mở browser khi dev
      proxy: {
        "/api": {
          target: isDev ? "http://127.0.0.1:8080" : API_URL,
          // changeOrigin: true,
          // secure: false,
          // rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, ".src"),
      }
    }
  }
})
