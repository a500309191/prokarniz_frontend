import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

export default defineConfig(({ mode }) => {
  const envPath = path.resolve(__dirname, '..', '.env')
  process.env = { ...process.env, ...loadEnv(mode, process.cwd(), envPath) }

  return {
    build: {
      assetsInlineLimit: 0,
    },
    // assetsInclude: ['**/*.json', '**/*.xml'],
    plugins: [react()],
    resolve: {
      alias: [
        { find: '@src', replacement: path.resolve(__dirname, 'src') },
        { find: '@stores', replacement: path.resolve(__dirname, 'src/stores') },
        { find: '@dxf', replacement: path.resolve(__dirname, 'src/dxf') },
      ],
    },
    base: './',
    root: './',
  }
})
