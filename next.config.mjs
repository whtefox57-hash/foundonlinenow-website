/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export → deploys to Netlify's free CDN tier with zero server cost.
  output: "export",
  // Folder-style URLs (/services/ → out/services/index.html) for reliable static hosting.
  trailingSlash: true,
  images: {
    // next/image optimization needs a server; static export serves images as-is.
    unoptimized: true,
  },
};

export default nextConfig;
