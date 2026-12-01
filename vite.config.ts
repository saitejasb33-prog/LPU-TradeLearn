import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { serverApp } from './server/app.ts'

function trademasterApiPlugin(): Plugin {
  return {
    name: 'trademaster-api-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/api')) {
          return serverApp(req as any, res as any, next);
        }
        next();
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    trademasterApiPlugin()
  ],
  server: {
    port: 5173,
    host: '127.0.0.1'
  }
})

