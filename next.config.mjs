/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/laksar-properties-',
  // Fully static export — deployable on Vercel, Netlify, GitHub Pages or any static host.
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // Static export cannot run the server-side image optimizer.
    // All imagery in /public is pre-optimized at build/authoring time (see scripts/optimize-images.py).
    unoptimized: true,
  },
};

export default nextConfig;
