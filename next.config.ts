import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Isolate hot reload from concurrent production builds.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  reactStrictMode: true,
  devIndicators: false,
  // Keep production compilation in-process on Windows.
  experimental: { cpus: 2, webpackBuildWorker: false },
};

export default nextConfig;
