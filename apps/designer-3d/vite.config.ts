import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

export default defineConfig({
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
        react: { singleton: true, requiredVersion: false },
        'react-dom': { singleton: true, requiredVersion: false },
        'react/jsx-runtime': { singleton: true, requiredVersion: false },
        zustand: { singleton: true, requiredVersion: false },
        '@imagiwear/store': { singleton: true, requiredVersion: false },
        three: { singleton: true, requiredVersion: false },
        '@react-three/fiber': { singleton: true, requiredVersion: false },
        '@react-three/drei': { singleton: true, requiredVersion: false },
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
