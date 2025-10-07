/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable ESLint during builds
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  reactStrictMode: true,
  
  // Fix: experimental.turbo should be an object, not boolean
  experimental: {
    turbo: {}  // Changed from: turbo: true
  },
  
  // Other configurations...
  images: {
    domains: ['your-domain.com'], // Add your image domains
  },
}

module.exports = nextConfig;