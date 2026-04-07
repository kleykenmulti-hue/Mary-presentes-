/** @type {import('next').NextConfig} */
// Technical update to force redeploy: 2026-04-06T22:35:35Z
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
