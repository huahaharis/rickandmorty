import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'rickandmortyapi.com',
        pathname: '/api/character/avatar/**',
      },
    ],
  },
  allowedDevOrigins: [
    'http://192.168.0.100:3000',
    'http://192.168.18.120:3000',
    'http://localhost:3000',
  ],
}

export default nextConfig
