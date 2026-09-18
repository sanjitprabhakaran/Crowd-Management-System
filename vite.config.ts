import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The preview is rendered inside the platform's iframe. Explicitly allow that
  // embedding context instead of inheriting restrictive frame headers.
  server: {
    host: true,
    headers: {
      'Content-Security-Policy': 'frame-ancestors *',
    },
  },
  preview: {
    host: true,
    headers: {
      'Content-Security-Policy': 'frame-ancestors *',
    },
  },
})
