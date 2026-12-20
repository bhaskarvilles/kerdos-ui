/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Empty for ui.kerdos.in / ui.kerdos.si; GitHub Pages sets /kerdos-ui
  basePath: process.env.DOCS_BASE_PATH || '',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}
module.exports = nextConfig
