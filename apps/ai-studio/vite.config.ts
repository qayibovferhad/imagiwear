import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { resolve } from 'path';
import { defineConfig } from 'vite';

// Absolute base URL so chunks load from the remote origin (3002) instead of
// being resolved against the host shell's origin (3000) → 404.
const REMOTE_BASE = process.env.AI_STUDIO_BASE ?? 'http://localhost:3002/';

export default defineConfig({
  base: REMOTE_BASE,
  plugins: [
    react(),
    federation({
      name: 'aiStudio',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './AIStudio': './src/components/AIStudio',
      },
      shared: {
        react: { singleton: true, requiredVersion: '*' },
        'react-dom': { singleton: true, requiredVersion: '*' },
        'react/jsx-runtime': { singleton: true, requiredVersion: '*' },
        zustand: { singleton: true, requiredVersion: '*' },
        '@imagiwear/store': { singleton: true, requiredVersion: '*' },
      },
    }),
  ],
  resolve: {
    alias: {
      // Resolves @/ imports used internally by @imagiwear/ui components
      '@': resolve(__dirname, '../../packages/ui/src'),
    },
  },
  server: { port: 3002 },
  preview: { port: 3002 },
  optimizeDeps: {
    esbuildOptions: { target: 'esnext' },
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
