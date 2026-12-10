import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base: './' lets the build run from any subpath, e.g. https://user.github.io/repo/
// outDir: 'docs' -> GitHub Pages "deploy from branch: main /" serves the built site.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'docs',
  },
})
