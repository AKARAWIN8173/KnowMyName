import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// build สำหรับ GitHub Pages → เว็บอยู่ที่ https://akarawin8173.github.io/KnowMyName/
// ตอน dev (npm run dev) ยังใช้ '/' เหมือนเดิม
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/KnowMyName/' : '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        about: resolve(import.meta.dirname, 'about.html'),
        projects: resolve(import.meta.dirname, 'projects.html'),
        project: resolve(import.meta.dirname, 'project.html'),
      },
    },
  },
}))
