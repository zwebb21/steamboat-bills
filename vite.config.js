import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      // Forward requests beginning with /api to Express.
      "/api": "http://localhost:5000",
    },
  },

})
