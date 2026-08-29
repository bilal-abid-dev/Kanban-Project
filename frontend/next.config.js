/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Uncomment and adjust if deploying to a subdirectory on GitHub Pages
  // basePath: '/your-repo-name',
  // assetPrefix: '/your-repo-name',
  trailingSlash: true,
}

module.exports = nextConfig