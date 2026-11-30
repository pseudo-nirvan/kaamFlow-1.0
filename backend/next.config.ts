import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Standalone output for Docker production image
  output: 'standalone',

  reactStrictMode: true,

  // Allow CORS from the frontend origin configured in env
  async headers() {
    const frontendOrigin = process.env.FRONTEND_ORIGIN ?? 'http://localhost:3000';
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: frontendOrigin },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,PATCH,DELETE,OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
    ];
  },
};

export default nextConfig;
