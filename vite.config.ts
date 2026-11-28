import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// base './' + single-file build => dist/index.html opens by double-click (no server needed)
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()], build: { chunkSizeWarningLimit: 2000 } })
