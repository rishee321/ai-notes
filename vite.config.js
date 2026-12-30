import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Keep dependencies installed in the parent folder on the app's React copy.
    dedupe: ['react', 'react-dom'],
  },
})
