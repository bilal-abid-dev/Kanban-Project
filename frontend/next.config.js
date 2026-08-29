/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // GitHub Pages deployment
  basePath: '/Kanban-Project',
  assetPrefix: '/Kanban-Project',
  trailingSlash: true
}

module.exports = nextConfig