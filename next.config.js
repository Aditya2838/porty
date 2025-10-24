// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // enables static export
  images: {
    unoptimized: true,  // ✅ disable Image Optimization API
  },
};

module.exports = nextConfig;
