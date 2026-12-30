import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// ADR-001: port configuration is MANDATORY — Vite defaults to 5173 (reserved on this
// host) and falls forward to the next free port; 127.0.0.1 + 5190 + strictPort pins it.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 5190,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 5190,
    strictPort: true,
  },
})
