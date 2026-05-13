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
