/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // Poster selalu lewat /api/image (proxy) memakai <img>, jadi optimasi next/image tidak dipakai.
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  // URL callback webhook yang lebih pendek untuk SociaBuzz.
  async rewrites() {
    return [{ source: '/webhook/sociabuzz', destination: '/api/webhook/sociabuzz' }];
  },
};
module.exports = nextConfig;
