import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// dev: `vite` serves index.html (a stand-in for the guide column) for filming.
// build: one IIFE (guide-demos.js + guide-demos.css) that prototype.html inlines.
export default defineConfig({
  plugins: [react()],
  server: { port: 5199, strictPort: true },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: { entry: 'src/mount.tsx', name: 'GuideDemos', formats: ['iife'], fileName: () => 'guide-demos.js', cssFileName: 'guide-demos' },
    rollupOptions: { output: { assetFileNames: 'guide-demos.[ext]' } },
  },
})
