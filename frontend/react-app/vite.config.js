import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Serve the original frontend folder (parent `frontend/`) as the static public directory
// This avoids copying binary image assets while keeping the duplicated HTML identical.
export default defineConfig({
  plugins: [react()],
  publicDir: path.resolve(__dirname, '..'),
  server: {
    proxy: {
      // Proxy /api requests to the backend server running on port 5000
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        rewrite: (p) => p // keep the path as-is
      }
    }
  }
})
