import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    tanstackStart({
      router: { entry: 'app/router.ts', generatedRouteTree: 'app/routeTree.gen.ts' }
    }),
    react()
  ],
  resolve: { tsconfigPaths: true },
  server: { port: 3000 }
})
