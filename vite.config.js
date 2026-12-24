import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Em desenvolvimento, responde /api com o mesmo back-end usado na Vercel.
const localBackend = () => {
  const use = (server) => {
    server.middlewares.use('/api', async (req, res, next) => {
      const { localApi } = await import('./server/dev.js')
      return localApi(req, res, next)
    })
  }
  return { name: 'back-end-local', configureServer: use, configurePreviewServer: use }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localBackend()],
  server: { watch: { ignored: ['**/.data/**'] } },
})
