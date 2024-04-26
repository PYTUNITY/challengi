import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    server: {
      port: 3000, 
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    plugins: [react()],
    build: {
      outDir: path.resolve(__dirname, 'dist'),
      chunkSizeWarningLimit: 1024
    },
    base: env.VITE_BASE_URL
  }
})
