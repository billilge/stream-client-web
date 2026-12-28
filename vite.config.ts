import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  // 리프레시 토큰 쿠키가 SameSite=Lax라 localhost에서 서버 주소로 바로 보내면 붙지 않는다. 개발 서버는 같은 출처의
  // `/v1`로 받아 서버로 넘긴다(src/shared/api/config.ts) — 쿠키는 localhost에 저장된다.
  server: {
    proxy: {
      "/v1": {
        changeOrigin: true,
        target: loadEnv(mode, process.cwd(), "").VITE_API_BASE_URL,
      },
    },
  },
}));
