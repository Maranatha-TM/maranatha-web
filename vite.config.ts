import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // 5174, so it can run beside Speranța's site (5173).
    port: 5174,
    // In dev, /api/* is proxied to the API so the client can use same-origin relative URLs
    // (no CORS, no hard-coded host). Defaults to a local maranatha-api (`dotnet run`, port
    // 5282); point it elsewhere with MARANATHA_API_PROXY=https://… bun run dev
    proxy: {
      '/api': {
        target: process.env.MARANATHA_API_PROXY ?? 'http://localhost:5282',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
