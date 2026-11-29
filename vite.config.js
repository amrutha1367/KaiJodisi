import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development, proxy /api to your backend so the browser talks to ONE origin.
// That keeps HttpOnly + SameSite cookies working without loosening CORS.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:8000', changeOrigin: false },
    },
  },
});
