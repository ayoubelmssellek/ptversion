import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/channels", destination: "/canais", permanent: true },
      { source: "/subscriptions", destination: "/precos", permanent: true },
      { source: "/why-us", destination: "/sobre-nos", permanent: true },
    ];
  },
};

export default nextConfig;
