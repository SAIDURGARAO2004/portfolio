import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// For GitHub Pages project sites, set base to '/<your-repo-name>/'
// (e.g. base: '/my-portfolio/'). For Vercel or a user site, keep '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
