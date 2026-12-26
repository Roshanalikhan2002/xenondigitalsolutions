/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the build writes plain files to ./out, which Cloudflare serves.
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
