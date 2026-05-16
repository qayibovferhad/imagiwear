import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

// Absolute base URL so chunks load from the remote origin (3001) instead of
// being resolved against the host shell's origin (3000) → 404.
const REMOTE_BASE = process.env.DESIGNER_3D_BASE ?? 'http://localhost:3001/';

export default defineConfig({
  base: REMOTE_BASE,
  plugins: [
    react(),
    federation({
      name: 'designer3d',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './GarmentScene': './src/components/GarmentScene',
      },
      shared: {
        react: { singleton: true, requiredVersion: '*' },
        'react-dom': { singleton: true, requiredVersion: '*' },
        'react/jsx-runtime': { singleton: true, requiredVersion: '*' },
        zustand: { singleton: true, requiredVersion: '*' },
        '@imagiwear/store': { singleton: true, requiredVersion: '*' },
        three: { singleton: true, requiredVersion: '*' },
        '@react-three/fiber': { singleton: true, requiredVersion: '*' },
        '@react-three/drei': { singleton: true, requiredVersion: '*' },
      },
    }),
  ],
  server: { port: 3001 },
  preview: { port: 3001 },
  optimizeDeps: {
    esbuildOptions: { target: 'esnext' },
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
