import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  server: {
    host: true,
    open: true,
    allowedHosts: ['localhost', '127.0.0.1', '0.0.0.0', 'aliyigittas.local'],
  },
  plugins: [react(), tailwindcss()],
})
