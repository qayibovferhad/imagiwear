import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      dts: false,
      remotes: {
        designer3d: {
          type: 'module',
          name: 'designer3d',
          entry: `${process.env.VITE_DESIGNER_REMOTE_URL ?? 'http://localhost:3001'}/remoteEntry.js`,
          shareScope: 'default',
        },
        aiStudio: {
          type: 'module',
          name: 'aiStudio',
          entry: `${process.env.VITE_AI_STUDIO_REMOTE_URL ?? 'http://localhost:3002'}/remoteEntry.js`,
          shareScope: 'default',
        },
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
  server: { port: 3000 },
  preview: { port: 3000 },
  optimizeDeps: {
    esbuildOptions: { target: 'esnext' },
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
