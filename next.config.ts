import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.example.com", // ✅ your CDN
        pathname: "/products/**", // ✅ match product images
      },
    ],
  },
};

export default nextConfig;
