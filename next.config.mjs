/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the build writes plain files to ./out, which Cloudflare serves.
  output: "export",
  // Read at build time. The booking button appears only when this is set.
  env: { BOOKING_URL: process.env.BOOKING_URL ?? "" },
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
