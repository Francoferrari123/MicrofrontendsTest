import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'base-app',
      filename: 'remoteEntry.js',
      exposes: {
        './SharedBadge': './src/SharedBadge.tsx',
      },
      remotes: {
        frontend1: 'http://localhost:5003/assets/remoteEntry.js',
        frontend2: 'http://localhost:5004/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  server: {
    port: 5002,
  },
  build: {
    target: 'esnext',
  },
})
