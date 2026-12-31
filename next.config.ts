import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Only in the Docker image: `next start` does not support it.
  output: process.env.BUILD_STANDALONE ? 'standalone' : undefined,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 90 is for the photos with small text on them, see ThemedPicture.
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
