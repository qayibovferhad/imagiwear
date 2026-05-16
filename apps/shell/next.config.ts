import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Workspace packages export raw TypeScript source. Without this, webpack's
  // SWC loader skips them (it only covers the app directory by default).
  transpilePackages: [
    '@imagiwear/store',
    '@imagiwear/ui',
    '@imagiwear/types',
    '@imagiwear/api-client',
  ],
};

export default nextConfig;
