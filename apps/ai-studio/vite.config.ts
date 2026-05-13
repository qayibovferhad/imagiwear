import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

export default defineConfig({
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
        react: { singleton: true, requiredVersion: false },
        'react-dom': { singleton: true, requiredVersion: false },
        'react/jsx-runtime': { singleton: true, requiredVersion: false },
        zustand: { singleton: true, requiredVersion: false },
        '@imagiwear/store': { singleton: true, requiredVersion: false },
      },
    }),
  ],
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
