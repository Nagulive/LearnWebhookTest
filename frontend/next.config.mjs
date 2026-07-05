/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:5005/api/:path*' // Proxy to Backend (local development)
      }
    ]
  }
};

export default nextConfig;
