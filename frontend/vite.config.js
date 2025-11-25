import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,                    // allows external access
    port: 5173,                    // internal container port
    allowedHosts: [
      "ae6f4b5a33f264eb191b98c59152050c-25710951.ap-south-1.elb.amazonaws.com"
    ]
  }
})
