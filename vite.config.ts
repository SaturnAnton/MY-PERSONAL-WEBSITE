import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 0, // niente font o immagini in data: URI (vedi la CSP in vercel.json)
  },
  server: {
    port: 5173,      // Assicurati che sia la porta corretta
    strictPort: true // Evita che Vite cambi porta automaticamente
  }
})
