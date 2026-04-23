import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import 'dotenv/config';

export default defineConfig({
  plugins: [react()],
  define: {
  "process.env.VITE_PROJECT_URL": JSON.stringify(process.env.VITE_PROJECT_URL),
  },
})