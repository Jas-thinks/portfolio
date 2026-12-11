import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env

export default defineConfig({
  // GitHub Pages serves this repository at /portfolio/; local dev and preview stay at /.
  base: env?.GITHUB_ACTIONS ? '/portfolio/' : '/',
  plugins: [react(), tailwindcss()],
})
