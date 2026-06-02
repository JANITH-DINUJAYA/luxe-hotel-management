import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ibb.co', // 🚀 Added to catch base links
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;