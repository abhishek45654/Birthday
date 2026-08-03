import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use VITE_BASE env var to set base at build time (helpful for GitHub Pages)
// Example: set VITE_BASE to '/repo/' in GitHub Action or locally for production builds
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()]
})
