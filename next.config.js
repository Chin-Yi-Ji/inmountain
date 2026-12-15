/** @type {import('next').NextConfig} */
const nextConfig = {
  // 輸出純靜態網站（out/），部署到 Cloudflare Workers Static Assets
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
}

module.exports = nextConfig
