import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Serve the original frontend folder (parent `frontend/`) as the static public directory
// This avoids copying binary image assets while keeping the duplicated HTML identical.
export default defineConfig({
  plugins: [react()],
  publicDir: path.resolve(__dirname, '..')
})
