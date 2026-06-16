/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export — produces a fully static site in /out.
  // Ideal for Netlify: edit a JSON, push to GitHub, Netlify rebuilds automatically.
  output: "export",
  trailingSlash: true,
  images: {
    // next/image optimization is disabled for static export (no server runtime).
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default nextConfig;
