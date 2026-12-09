import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves project sites from /<repo-name>/.
// GITHUB_ACTIONS is set automatically inside GitHub Actions runners.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/travel_vibz/' : '/',
})
