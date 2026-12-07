import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const allowed = (process.env.VITE_ALLOWED_HOST || '')
  .split(',')
  .map((h) => h.trim())
  .filter(Boolean)

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: allowed,
  },
})
