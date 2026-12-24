import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import markdownNotes from './tools/markdown.js'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base => works whether the site is served from
  // username.github.io/ or username.github.io/portfolio/ without edits.
  base: './',
  plugins: [markdownNotes(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        notFound: fileURLToPath(new URL('./404.html', import.meta.url)),
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        notes: fileURLToPath(new URL('./notes.html', import.meta.url)),
        note: fileURLToPath(new URL('./note.html', import.meta.url)),
        melbourne: fileURLToPath(new URL('./melbourne.html', import.meta.url)),
        resume: fileURLToPath(new URL('./resume.html', import.meta.url)),
      },
    },
  },
})
