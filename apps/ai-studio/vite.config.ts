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
        react: { singleton: true, requiredVersion: '*' },
        'react-dom': { singleton: true, requiredVersion: '*' },
        'react/jsx-runtime': { singleton: true, requiredVersion: '*' },
        zustand: { singleton: true, requiredVersion: '*' },
        '@imagiwear/store': { singleton: true, requiredVersion: '*' },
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
