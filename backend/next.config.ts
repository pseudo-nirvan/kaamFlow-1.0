import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Run only as an API server — no pages or static assets needed
  // Set custom port via `next dev --port 8000` / `next start --port 8000`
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
