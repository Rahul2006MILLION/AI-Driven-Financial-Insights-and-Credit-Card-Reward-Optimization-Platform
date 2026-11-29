// Origin of the FastAPI backend for the same-origin /api/v1 proxy.
// Override with CLIQ_BACKEND_ORIGIN when the backend is not on 127.0.0.1:8000.
const BACKEND_ORIGIN = process.env.CLIQ_BACKEND_ORIGIN || 'http://127.0.0.1:8000';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: `${BACKEND_ORIGIN}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
