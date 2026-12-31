import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function viteBase() {
  const path = process.env.VITE_BASE_PATH
  if (!path || path === '/') return '/'
  return path.endsWith('/') ? path : `${path}/`
}

export default defineConfig({
  base: viteBase(),
  define: process.env.GITHUB_EVENT_NAME === 'pull_request'
    ? { 'import.meta.env.VITE_FIREBASE_DATABASE_URL': JSON.stringify('https://fixture.invalid') }
    : {},
  build: { rolldownOptions: { input: ['index.html', 'demo.html'] } },
  plugins: [react(), tailwindcss()],
})
