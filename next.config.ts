import { basePath } from './config/paths.ts';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  poweredByHeader: false,
  experimental: { cpus: 3 },
};
export default nextConfig;
